/* PostHog analytics (US cloud): page views, autocapture and session replay on the live site only.
   gbTrack(name, props) records a custom event; calls made before PostHog has loaded are queued.
   Previews (*.pages.dev) and local servers are not tracked. */
(function () {
  var KEY = "phc_o9wi3RK2nUfY6nqiQFPfkoTRhxZ3WKQEKVkyt8WUzNaG"; // public project key, safe in page source
  var HOST = "https://us.i.posthog.com";
  var queue = [], ready = false;

  window.gbTrack = function (name, props) {
    if (ready) window.posthog.capture(name, props || {}, { transport: "sendBeacon", send_instantly: true });
    else queue.push([name, props]);
  };

  var h = location.hostname;
  var live = h === "gregbiggers.com" || h === "www.gregbiggers.com" || window.__GB_ANALYTICS_FORCE;
  if (!live) { window.gbTrack = function () {}; return; }

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://us-assets.i.posthog.com/static/array.js";
  s.onload = function () {
    window.posthog.init(KEY, {
      api_host: HOST,
      person_profiles: "identified_only",
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
      respect_dnt: true,
      disable_session_recording: false,
      session_recording: { maskAllInputs: true },
      loaded: function () {
        ready = true;
        queue.splice(0).forEach(function (q) { window.gbTrack(q[0], q[1]); });
      }
    });
  };
  document.head.appendChild(s);
})();
