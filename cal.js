/* cal.com booking: opens the scheduler as a pop-up on the current page, then sends the
   visitor to /next-steps/ once the booking succeeds. Change CAL_LINK to point at another event. */
(function () {
  var CAL_LINK = "continuous-book/25min";
  var CONFIRM_URL = "/next-steps/";
  // which event was opened -> the ?offer= tag that picks the question list on /next-steps/
  var OFFERS = {
    "25-min-discovery-call-intensives": "intensives",
    "25-min-discovery-call-product-coaching": "product",
    "25-min-discovery-call-career-jumpstart": "career",
    "25-min-discovery-call-incorruptible": "incorruptible",
    "25-min-call-linkedin": "linkedin"
  };
  var offer = "";

  (function (C, A, L) {
    var p = function (a, ar) { a.q.push(ar); };
    var d = C.document;
    C.Cal = C.Cal || function () {
      var cal = C.Cal, ar = arguments;
      if (!cal.loaded) {
        cal.ns = {}; cal.q = cal.q || [];
        var s = d.head.appendChild(d.createElement("script")); s.src = A;
        s.onerror = function () { C.__calFailed = true; };
        cal.loaded = true;
      }
      if (ar[0] === L) {
        var api = function () { p(api, arguments); };
        var namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === "string") {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ["initNamespace", namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");

  Cal("init", "intro", { origin: "https://app.cal.com" });
  Cal.ns.intro("ui", {
    theme: "light",
    layout: "month_view",
    cssVarsPerTheme: { light: { "cal-brand": "#0e3429" }, dark: { "cal-brand": "#0e3429" } }
  });
  Cal.ns.intro("on", {
    action: "bookingSuccessfulV2",
    callback: function (e) {
      // pass the booked time to the confirmation page so it can show it
      var d = (e && e.detail && e.detail.data) || {}, q = [];
      if (window.gbTrack) window.gbTrack("booking_confirmed", { offering: offer || "general" });
      if (offer) q.push("offer=" + offer);
      if (d.startTime) q.push("start=" + encodeURIComponent(d.startTime));
      if (d.startTime && d.endTime) q.push("end=" + encodeURIComponent(d.endTime));
      window.location.href = CONFIRM_URL + (q.length ? "?" + q.join("&") : "");
    }
  });

  // A link to /?book=linkedin (the LinkedIn profile button) opens that event's booking pop-up on arrival;
  // any other /?book=... value opens the general one.
  try {
    var u = new URL(window.location.href);
    if (u.searchParams.has("book")) {
      var src = u.searchParams.get("book");
      u.searchParams.delete("book");
      window.history.replaceState(null, "", u.pathname + u.search + u.hash);
      offer = src === "linkedin" ? "linkedin" : "";
      if (window.gbTrack) window.gbTrack("book_click", { offering: offer || "general", via: "link" });
      Cal.ns.intro("modal", { calLink: src === "linkedin" ? "continuous-book/25-min-call-linkedin" : CAL_LINK, config: { layout: "month_view" } });
    }
  } catch (err) {}

  // Every link to one of the booking pages opens the pop-up (the event is taken from the link);
  // if the embed can't load, the link works normally.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="cal.com/continuous-book/"]');
    if (!a || window.__calFailed || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    var m = a.getAttribute("href").match(/cal\.com\/(continuous-book\/[^\/?#]+)/);
    e.preventDefault();
    offer = (m && OFFERS[m[1].split("/")[1]]) || "";
    if (window.gbTrack) window.gbTrack("book_click", { offering: offer || "general", via: "button" });
    Cal.ns.intro("modal", { calLink: m ? m[1] : CAL_LINK, config: { layout: "month_view" } });
  });
})();
