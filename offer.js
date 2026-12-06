/* Masia offer page add-ons:
   1) Accept / decline buttons that send the answer on WhatsApp (all pages).
   2) Optional expiry timer (default use: 480 min = 8 hours) from the first time the customer opens the page
      (only when the page sets Q.timerMin). Add ?agent=1 to the URL to preview without starting it. */
(function () {
  if (typeof Q === "undefined" || typeof render !== "function") return;
  var AR = (document.documentElement.lang || "").indexOf("ar") === 0;
  var T = function (he, ar) { return AR ? ar : he; };
  var byId = function (id) { return document.getElementById(id); };
  var money = function (n) { return "₪" + Number(n).toLocaleString("en-US"); };
  var curSel = function () { try { return sel; } catch (e) { return 0; } };
  var pax = function () { try { return PAX; } catch (e) { return Q.pax || 2; } };
  var paxl = function () { try { return PAXL; } catch (e) { return "לזוג"; } };
  var wa = function (text) { return "https://wa.me/" + Q.whatsapp + "?text=" + encodeURIComponent(text); };
  var url = location.origin + location.pathname;
  var waSvg = '<svg viewBox="0 0 24 24" fill="#fff" width="22" height="22"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';

  var css = document.createElement("style");
  css.textContent =
    "#mDecline{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px auto 4px;max-width:520px;width:100%;box-sizing:border-box;background:#fff;color:#16213e;border:1.5px solid #c9ccd6;font:700 16px inherit;padding:13px 18px;border-radius:99px;cursor:pointer}" +
    "#mReasons{display:none;flex-wrap:wrap;gap:8px;justify-content:center;max-width:520px;margin:8px auto 4px}" +
    "#mReasons.on{display:flex}" +
    "#mReasons p{width:100%;text-align:center;margin:0 0 2px;font-weight:700;color:#16213e}" +
    "#mReasons a{padding:9px 14px;border-radius:99px;border:1.5px solid #b8975f;background:#fbf6ea;color:#16213e;text-decoration:none;font-weight:700;font-size:14px}" +
    "#mTimer{position:fixed;top:0;inset-inline:0;z-index:60;background:linear-gradient(90deg,#16213e,#22305a);color:#fff;text-align:center;font:800 15px inherit;padding:9px 10px;border-bottom:2px solid #b8975f;box-shadow:0 4px 14px rgba(0,0,0,.25)}" +
    "#mTimer b{color:#e9d3a6;font-variant-numeric:tabular-nums;letter-spacing:1px;font-size:17px}" +
    "#mTimer.low{background:linear-gradient(90deg,#8a1c1c,#b42a2a)}" +
    "body.mHasTimer{padding-top:40px}" +
    "#mExpired{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(15,22,42,.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}" +
    "#mExpired .box{max-width:420px;width:100%;background:#fff;border-radius:22px;padding:26px 20px;text-align:center;border:2px solid #b8975f;box-shadow:0 20px 50px rgba(0,0,0,.35)}" +
    "#mExpired h3{margin:6px 0 8px;font-size:23px;color:#16213e}" +
    "#mExpired p{margin:0 0 16px;color:#444;line-height:1.6;font-size:16px}" +
    "#mExpired a{display:flex;align-items:center;justify-content:center;gap:10px;background:#25a35a;color:#fff;text-decoration:none;font-weight:800;font-size:17px;padding:14px 18px;border-radius:99px}";
  document.head.appendChild(css);

  function optInfo() {
    var o = Q.options[curSel()] || Q.options[0];
    return { o: o, total: o.total || o.pp * (o.pax || pax()), pl: o.paxl || paxl() };
  }

  /* ---------- 1) accept / decline ---------- */
  function decorate() {
    var i = optInfo();
    var accept = T("✅ היי Masia, אני מאשר/ת את ההצעה ורוצה להתקדם להזמנה!\n", "✅ مرحباً Masia، أنا موافق/ة على العرض وبدي أكمّل الحجز!\n") + Q.title + "\n" + i.o.tag + "\n" + (i.o.detail ? i.o.detail + " · " + T("סה״כ ", "المجموع ") + money(i.o.total) : (pax() === 1 && !i.o.pax ? money(i.total) + " " + i.pl : money(i.o.pp) + T(" לנוסע/ת · ", " للشخص · ") + money(i.total) + " " + i.pl)) + "\n" + url;
    ["cta", "cta2"].forEach(function (id) {
      var a = byId(id); if (!a) return;
      a.href = wa(accept);
      a.innerHTML = waSvg + "<span>" + T("✅ אישור ההצעה", "✅ موافق على العرض") + "</span><span class=\"p\">" + money(i.total) + "</span>";
    });
    var cta = byId("cta");
    if (cta && !byId("mDecline")) {
      var btn = document.createElement("button");
      btn.id = "mDecline"; btn.type = "button";
      btn.textContent = T("❌ ההצעה לא מתאימה לי", "❌ العرض مش مناسب إلي");
      var box = document.createElement("div"); box.id = "mReasons";
      cta.insertAdjacentElement("afterend", btn);
      btn.insertAdjacentElement("afterend", box);
      btn.addEventListener("click", function () { box.classList.toggle("on"); });
    }
    var box2 = byId("mReasons");
    if (box2) {
      var reasons = AR ? [["💰", "السعر"], ["📅", "التواريخ"], ["🏨", "الفندق"], ["✈️", "ساعات الطيران"], ["💬", "سبب تاني"]] : [["💰", "המחיר"], ["📅", "התאריכים"], ["🏨", "המלון"], ["✈️", "שעות הטיסה"], ["💬", "סיבה אחרת"]];
      box2.innerHTML = "<p>" + T("מה לא מתאים? נשמח למצוא לכם משהו אחר 🙏", "شو مش مناسب؟ بنحب نلاقيلكم إشي تاني 🙏") + "</p>" + reasons.map(function (r) {
        var t = T("❌ היי Masia, ההצעה לא מתאימה לי.\nהסיבה: ", "❌ مرحباً Masia، العرض مش مناسب إلي.\nالسبب: ") + r[1] + "\n" + Q.title + "\n" + url;
        return "<a target=\"_blank\" rel=\"noopener\" href=\"" + wa(t) + "\">" + r[0] + " " + r[1] + "</a>";
      }).join("");
    }
  }
  var orig = render;
  render = function () { orig.apply(this, arguments); decorate(); };
  decorate();

  /* ---------- 2) expiry timer ---------- */
  var mins = Number(Q.timerMin || 0);
  if (!mins) return;
  var isAgent = /[?&]agent=1\b/.test(location.search);
  var key = "masiaOpen:" + location.pathname + ":" + (Q.timerId || "");
  var start = null;
  try { start = Number(localStorage.getItem(key)) || null; } catch (e) {}
  if (!start) { start = Date.now(); if (!isAgent) { try { localStorage.setItem(key, String(start)); } catch (e) {} } }
  var end = start + mins * 60000;

  var valid = byId("valid");
  var hrs = mins / 60, dur = AR ? (mins % 60 ? mins + " دقيقة" : (hrs === 1 ? "ساعة وحدة" : hrs === 2 ? "ساعتين" : hrs + " ساعات")) : (mins % 60 ? mins + " דקות" : (hrs === 1 ? "שעה אחת" : hrs === 2 ? "שעתיים" : hrs + " שעות"));
  if (valid) valid.textContent = dur + T(" מרגע פתיחת ההצעה ⏳", " من لحظة فتح العرض ⏳");

  var bar = document.createElement("div"); bar.id = "mTimer";
  document.body.appendChild(bar); document.body.classList.add("mHasTimer");

  function expire() {
    bar.remove(); document.body.classList.remove("mHasTimer");
    if (byId("mExpired")) return;
    var t = T("היי Masia 👋\nפתחתי את ההצעה אבל היא פגה ⌛\nאפשר מחיר מעודכן?\n", "مرحباً Masia 👋\nفتحت العرض بس خلص وقته ⌛\nممكن سعر محدّث؟\n") + Q.title + "\n" + url;
    var ov = document.createElement("div"); ov.id = "mExpired";
    ov.innerHTML = "<div class=\"box\"><div style=\"font-size:46px\">⌛</div><h3>ההצעה פגה</h3>" +
      "<p>ההצעה הייתה בתוקף ל" + dur + " בלבד מרגע הפתיחה.<br>מחירי הטיסות משתנים כל הזמן — כתבו לנו ונבדוק עבורכם מחיר עדכני ומקומות פנויים.</p>" +
      "<a target=\"_blank\" rel=\"noopener\" href=\"" + wa(t) + "\">" + waSvg + "<span>" + T("לבקשת מחיר מעודכן", "اطلب سعر محدّث") + "</span></a></div>";
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
  }
  function tick() {
    var left = end - Date.now();
    if (left <= 0) { if (isAgent) { bar.innerHTML = "👀 תצוגת סוכן · הטיימר לא רץ"; return; } expire(); return; }
    var h = Math.floor(left / 3600000), m = Math.floor(left % 3600000 / 60000), s = Math.floor(left % 60000 / 1000);
    var two = function (n) { return (n < 10 ? "0" : "") + n; };
    bar.classList.toggle("low", left < 30 * 60000);
    bar.innerHTML = (isAgent ? "👀 " + T("תצוגת סוכן", "عرض الوكيل") + " · " : "") + "⏳ " + T("ההצעה בתוקף עוד", "العرض ساري كمان") + " <b>" + (h ? h + ":" : "") + two(m) + ":" + two(s) + "</b>" + (h ? T(" שעות", " ساعات") : T(" דקות", " دقيقة"));
    setTimeout(tick, 1000);
  }
  tick();
})();
