import test from "node:test";
import assert from "node:assert/strict";
import { evaluate, mayPublish, noticeFor, publishTime } from "./rule.mjs";

const SIM_AT = "2027-01-01T12:00:00Z"; // 09:00 in São Paulo
const sim = (stage, extra = {}) => ({ stage, status: "sim", version: 3, at: SIM_AT, ...extra });
const post = (extra = {}) => ({
  account_id: "instatotemaqa", title: "XV", status: "revisao", version: 3,
  scheduled_for: "2027-01-06T18:00", approvals: [sim("client")], ...extra,
});
const state = (extra) => evaluate(post(extra)).state;

test("a client Sim alone clears a post due 48h or more later", () => {
  assert.equal(state(), "cleared");
  assert.equal(state({ scheduled_for: "2027-01-03T09:00" }), "cleared"); // exactly 48h
});
test("under 48h also needs André's Sim", () => {
  assert.equal(state({ scheduled_for: "2027-01-03T08:59" }), "waiting_andre");
  assert.equal(state({ scheduled_for: "2027-01-03T08:59", approvals: [sim("client"), sim("andre_final")] }), "cleared");
});
test("dates without a zone are São Paulo time", () => {
  assert.equal(publishTime("2027-01-06T18:00"), Date.parse("2027-01-06T21:00:00Z"));
  assert.ok(Number.isNaN(publishTime("2027-01-06")));
  assert.equal(state({ scheduled_for: null }), "no_date");
});
test("nothing clears without the client's Sim on this version", () => {
  assert.equal(state({ approvals: [] }), "waiting_client");
  assert.equal(state({ approvals: [sim("andre_final")] }), "waiting_client");
  assert.equal(state({ version: 4 }), "waiting_client");
  assert.equal(state({ approvals: [sim("client", { at: "2027-01-01 12:00:00" })] }), "waiting_client");
  assert.equal(state({ approvals: [sim("client"), sim("client", { status: "ajuste", at: "2027-01-01T13:00:00Z" })] }), "waiting_client");
});
test("André's Ajuste stops the post, and his later Sim releases it", () => {
  const stop = sim("andre_final", { status: "ajuste", at: "2027-01-02T12:00:00Z" });
  assert.equal(state({ approvals: [sim("client"), stop] }), "stopped");
  assert.equal(state({ approvals: [sim("client"), stop, sim("andre_final", { at: "2027-01-02T13:00:00Z" })] }), "cleared");
});
test("a date already behind the approval needs a new date", () => {
  assert.equal(state({ scheduled_for: "2026-12-31T18:00", approvals: [sim("client"), sim("andre_final")] }), "date_passed");
});
test("Owen's own posts need no Sim but can be stopped", () => {
  const own = { account_id: "owenstrategy", approvals: [], scheduled_for: "2027-01-01T10:00" };
  assert.equal(state(own), "cleared");
  assert.equal(state({ ...own, status: "produzindo" }), "not_ready");
  assert.equal(state({ ...own, approvals: [sim("andre_final", { status: "ajuste" })] }), "stopped");
  assert.equal(noticeFor(post(own)), null);
});
test("an unknown account is treated as a client", () => {
  assert.equal(state({ account_id: undefined, approvals: [] }), "waiting_client");
});
test("publishing waits for the date and re-checks the answers", () => {
  const due = publishTime("2027-01-06T18:00");
  const scheduled = post({ status: "agendada" });
  assert.equal(mayPublish(scheduled, due - 1), false);
  assert.equal(mayPublish(scheduled, due), true);
  assert.equal(mayPublish({ ...scheduled, version: 4 }, due), false);
  assert.equal(mayPublish(post(), due), false); // not scheduled
  assert.equal(mayPublish({ ...scheduled, status: "no_ar" }, due), false);
  assert.equal(mayPublish(scheduled, due + 7 * 60 * 60 * 1000), false); // missed, needs a new date
});
test("André is told about each client Sim and until when he can stop it", () => {
  const n = noticeFor(post());
  assert.equal(n.needsAndreSim, false);
  assert.equal(n.stopUntil, "2027-01-06T21:00:00.000Z");
  assert.match(n.text, /@instatotemaqa "XV" for 6 Jan 2027, 18:00/);
  assert.equal(noticeFor(post({ scheduled_for: "2027-01-02T09:00" })).needsAndreSim, true);
});
