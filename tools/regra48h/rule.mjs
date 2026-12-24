// Scheduling rule for Owen Studio posts. Pure functions: no network, no storage, no clock of their own.
// Takes the post shape the Studio pages read from /api/dados:
// {account_id, title, status, version, scheduled_for, approvals:[{stage, status, version, at}]}

export const HOLD_MS = 48 * 60 * 60 * 1000;
// Owen's own profiles need nobody's Sim. André can still stop a post with "ajuste".
export const OWN_ACCOUNTS = new Set(["owenstrategy"]);

const ZONE = /(Z|[+-]\d{2}:?\d{2})$/;
const LOCAL = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/;

// The Studio saves dates as São Paulo wall time without a zone (UTC-3, no daylight saving).
// A server running in UTC would read them three hours early.
export function publishTime(text) {
  if (typeof text !== "string") return NaN;
  if (LOCAL.test(text)) return Date.parse(text + "-03:00");
  return ZONE.test(text) ? Date.parse(text) : NaN;
}

// Newest answer of one stage for the version on screen. An answer without a zone on `at` does not count.
function latest(post, stage) {
  let best = null;
  for (const a of post.approvals || []) {
    if (a.stage !== stage || a.version == null || String(a.version) !== String(post.version)) continue;
    if (typeof a.at !== "string" || !ZONE.test(a.at) || Number.isNaN(Date.parse(a.at))) continue;
    if (!best || Date.parse(a.at) >= Date.parse(best.at)) best = a;
  }
  return best;
}

// States: cleared | waiting_client | waiting_andre | stopped | not_ready | published | no_date | date_passed
export function evaluate(post) {
  if (post.status === "no_ar") return { state: "published" };
  const publishAt = publishTime(post.scheduled_for);
  if (Number.isNaN(publishAt)) return { state: "no_date" };
  const andre = latest(post, "andre_final");
  if (andre && andre.status !== "sim") return { state: "stopped", publishAt };
  if (post.status === "ideia" || post.status === "produzindo") return { state: "not_ready", publishAt };

  if (OWN_ACCOUNTS.has(post.account_id)) return { state: "cleared", publishAt };

  const client = latest(post, "client");
  if (!client || client.status !== "sim") return { state: "waiting_client", publishAt };
  const approvedAt = Math.max(Date.parse(client.at), andre ? Date.parse(andre.at) : 0);
  if (publishAt <= approvedAt) return { state: "date_passed", publishAt };
  const short = publishAt - Date.parse(client.at) < HOLD_MS;
  if (short && !andre) return { state: "waiting_andre", publishAt };
  return { state: "cleared", publishAt };
}

// A post this far past its time was missed: it needs a new date, so an old backlog never goes out at once.
export const LATE_MS = 6 * 60 * 60 * 1000;

// The publisher asks this right before posting, so a stop, an edit or a new date always counts.
export function mayPublish(post, now = Date.now()) {
  if (post.status !== "agendada") return false;
  const result = evaluate(post);
  return result.state === "cleared" && now >= result.publishAt && now - result.publishAt <= LATE_MS;
}

// What André is told after a client's Sim. Null when there is nothing to tell.
export function noticeFor(post) {
  if (OWN_ACCOUNTS.has(post.account_id)) return null;
  const { state, publishAt } = evaluate(post);
  if (state !== "cleared" && state !== "waiting_andre") return null;
  const when = new Date(publishAt).toLocaleString("en-GB", { timeZone: "America/Sao_Paulo", dateStyle: "medium", timeStyle: "short" });
  const action = state === "waiting_andre"
    ? "Due in under 48h: it will not go out without your Sim."
    : "It goes out on its own. Answer Ajuste before then to stop it.";
  return {
    needsAndreSim: state === "waiting_andre",
    stopUntil: new Date(publishAt).toISOString(),
    text: `Client Sim: @${post.account_id} "${post.title}" for ${when} (São Paulo). ${action}`,
  };
}
