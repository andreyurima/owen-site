// Owen unify bridge — Totem client app <-> Owen Studio engine (own motor).
// One app, one bank: profile/Planejamento here, Agenda/Fluxo/Criação in ../studio/,
// approvals saved in the Owen Studio D1 via private link. No Ratoeira code/names.
// Workflow: IA cria -> André feedback -> IA edita -> cliente aprova -> IA/API publica.
(function () {
  "use strict";
  var ENGINE = "https://owen-studio.andreyurim2.workers.dev";
  var OLD = "https://owen-aprovacoes.andreyurim2.workers.dev";
  var realFetch = window.fetch.bind(window);

  function hashPart(name) {
    var parts = location.hash.replace(/^#/, "").split("&");
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf(name + "=") === 0) return decodeURIComponent(parts[i].slice(name.length + 1));
    }
    return "";
  }
  function storedKey() {
    var names = ["owen-approval-key:totem-client", "owen-approval-key:instatotem"];
    for (var i = 0; i < names.length; i++) {
      try { var v = localStorage.getItem(names[i]) || sessionStorage.getItem(names[i]); if (v) return v; } catch (e) {}
    }
    return "";
  }
  var key = hashPart("k") || storedKey();
  var perfil = hashPart("perfil") || "totem";
  var handle = perfil === "gifts" ? "instatotemgifts" : "instatotemaqa";
  var plan = (window.PROFILES && window.PROFILES[perfil] && window.PROFILES[perfil].plan) || [];

  // Same fingerprint the app uses, so a saved Sim matches the version on screen.
  function versionOf(x) {
    var h = 5381, s = [x.date, x.caption, x.cover, x.canva].concat(x.slides || []).join("|");
    for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.codePointAt(i)) >>> 0;
    return h.toString(36);
  }
  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:99;background:#0b0f0c;color:#fff;font:600 13px -apple-system,sans-serif;padding:11px 16px;border-radius:99px;box-shadow:0 6px 24px #0006;max-width:92vw;text-align:center";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 5200);
  }
  function engine(path, method, body) {
    return realFetch(ENGINE + path, {
      method: method || "GET", cache: "no-store",
      headers: Object.assign({ Authorization: "Bearer " + key }, method === "POST" ? { "Content-Type": "application/json", "X-Owen": "1" } : {}),
      body: body ? JSON.stringify(body) : undefined
    });
  }
  var cache = null; // {usuario, posts} from /api/dados
  function loadDados() {
    if (!key) return Promise.resolve(null);
    return engine("/api/dados").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function matchPost(planItem, posts) {
    return (posts || []).find(function (p) {
      return p.account_id === handle && (p.scheduled_for || "").slice(0, 10) === planItem.date && p.title === planItem.title;
    }) || (posts || []).find(function (p) {
      return p.account_id === handle && (p.scheduled_for || "").slice(0, 10) === planItem.date;
    }) || null;
  }
  function stageOf(usuario) {
    if (!usuario) return "";
    if (usuario.role === "owen_admin") return "andre_final";
    if (usuario.role === "client_approver") return "client";
    return "";
  }
  function itemsFrom(dados) {
    var items = {}, stage = stageOf(dados && dados.usuario);
    plan.forEach(function (x) {
      var p = matchPost(x, dados && dados.posts);
      if (!p) return;
      var a = (p.approvals || []).find(function (v) { return v.stage === stage; });
      if (a) items[x.id] = { status: a.status, note: a.note || "", version: versionOf(x), by: a.by_person, at: a.at };
    });
    return items;
  }
  function jsonResponse(obj, status) {
    return new Response(JSON.stringify(obj), { status: status || 200, headers: { "Content-Type": "application/json" } });
  }

  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (url.indexOf(OLD + "/v1/") !== 0) return realFetch(input, init);
    var method = ((init && init.method) || "GET").toUpperCase();
    if (method === "GET") {
      return loadDados().then(function (dados) {
        cache = dados;
        if (!dados) return jsonResponse({ items: {}, you: "" });
        var canAnswer = !!stageOf(dados.usuario);
        banner(dados);
        return jsonResponse({ items: itemsFrom(dados), you: canAnswer ? (dados.usuario.name || "") : "" });
      });
    }
    // POST {post,status,note,version} -> engine revisar (workflow order enforced there)
    var body = {};
    try { body = JSON.parse((init && init.body) || "{}"); } catch (e) {}
    var x = plan.find(function (v) { return v.id === body.post; });
    return loadDados().then(function (dados) {
      cache = dados;
      var p = x && dados && matchPost(x, dados.posts);
      if (!p) { toast("Post ainda não está no banco do Owen Studio."); return jsonResponse({ item: null }); }
      var stage = stageOf(dados.usuario);
      var andre = (p.approvals || []).find(function (v) { return v.stage === "andre_final" && v.status === "sim" && v.version === p.version; });
      if (stage === "client" && !andre) {
        toast("Aguardando o feedback do André primeiro. Depois o seu sim libera.");
        return jsonResponse({ item: null });
      }
      var send = function () {
        return engine("/api/posts/" + encodeURIComponent(p.id) + "/revisar", "POST", { decisao: body.status, comentario: body.note || "" });
      };
      var first = (stage === "andre_final" && ["ideia", "produzindo"].indexOf(p.status) >= 0)
        ? engine("/api/posts/" + encodeURIComponent(p.id) + "/mover", "POST", { status: "revisao" }).then(send)
        : send();
      return first.then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) {
            toast(d.erro === "aguardando_feedback_andre" ? "Aguardando o feedback do André primeiro."
              : d.erro === "post_nao_esta_em_revisao" ? "Post ainda em produção com a IA."
              : "Não salvou no Owen Studio (" + (d.erro || r.status) + ").");
            return jsonResponse({ item: null });
          }
          toast(d.status === "agendada" ? "Sim salvo. Post agendado no Owen Studio."
            : stage === "andre_final" ? "Seu feedback foi salvo. Agora o cliente aprova."
            : "Sim salvo no Owen Studio.");
          return jsonResponse({ item: { status: body.status, note: body.note || "", version: versionOf(x), by: dados.usuario.name || "", at: new Date().toISOString() } });
        });
      }).catch(function () { toast("Sem conexão com o Owen Studio. Não salvou."); return jsonResponse({ item: null }); });
    });
  };

  function banner(dados) {
    if (document.getElementById("owenUnifyBar")) return;
    var stage = stageOf(dados.usuario), waitingAndre = 0, waitingClient = 0, scheduled = 0;
    plan.forEach(function (x) {
      var p = matchPost(x, dados.posts); if (!p) return;
      var andre = (p.approvals || []).some(function (v) { return v.stage === "andre_final" && v.status === "sim" && v.version === p.version; });
      var client = (p.approvals || []).some(function (v) { return v.stage === "client" && v.status === "sim" && v.version === p.version; });
      if (p.status === "agendada") scheduled++;
      else if (!andre) waitingAndre++;
      else if (!client) waitingClient++;
    });
    var bar = document.createElement("div");
    bar.id = "owenUnifyBar";
    bar.style.cssText = "max-width:470px;margin:0 auto;padding:8px 16px;background:#0b0f0c;color:#fff;font:600 12px -apple-system,sans-serif;display:flex;gap:10px;align-items:center;flex-wrap:wrap";
    var who = dados.usuario.name || "";
    bar.innerHTML = "<span>Owen Studio ligado · " + who + "</span><span style='color:#c9c9c9'>" +
      waitingAndre + " aguardando André · " + waitingClient + " aguardando cliente · " + scheduled + " agendado(s)</span>" +
      "<a style='color:#E4EE2D;margin-left:auto' href='../studio/" + (key ? "#k=" + encodeURIComponent(key) : "") + "'>Agenda · Fluxo · Criação</a>";
    var main = document.querySelector("main");
    if (main) main.parentNode.insertBefore(bar, main);
  }

  // PWA: install as app from the private link (no store).
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; showInstall(); });
  function showInstall() {
    if (document.getElementById("owenInstall") || window.matchMedia("(display-mode: standalone)").matches) return;
    var b = document.createElement("button");
    b.id = "owenInstall"; b.type = "button"; b.textContent = "Instalar app Owen";
    b.style.cssText = "position:fixed;right:14px;bottom:18px;z-index:98;border:0;background:#0b0f0c;color:#E4EE2D;font:700 13px -apple-system,sans-serif;padding:11px 16px;border-radius:99px;box-shadow:0 6px 24px #0006;cursor:pointer";
    b.onclick = function () {
      if (deferred) { deferred.prompt(); deferred = null; b.remove(); }
      else toast("No iPhone: Compartilhar → Adicionar à Tela de Início.");
    };
    document.body.appendChild(b);
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (/iphone|ipad/i.test(navigator.userAgent) && !window.navigator.standalone) showInstall();
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  });
})();
