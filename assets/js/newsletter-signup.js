// DataTalks.Club Weekly signup (MLWiki capture block, added 25 Dec 2026).
// Posts to Relay's public list subscribe endpoint — the same endpoint
// datatalks.club's own newsletter form ends up calling (list slug
// dtc-newsletter), with the article URL in `page`, which Relay records
// as the subscription's source page. The request is a CORS "simple
// request" (text/plain), so no preflight is needed; the response is
// opaque, so the block answers optimistically, exactly like the
// datatalks.club form itself does. On a completed submit it fires the
// GA4 event `newsletter_signup` with source=mlwiki.
(function () {
  var ENDPOINT =
    "https://relay.datatalks.club/api/public/lists/dtc-newsletter/subscribe";
  var SUCCESS = "You are subscribed to the weekly DataTalks.Club newsletter.";
  var FAILED =
    "Something went wrong and we couldn't subscribe you. " +
    "Please try again, or email alexey@datatalks.club.";
  var INVALID = "Please enter a valid email address.";

  function attach(form) {
    var box = form.parentNode;
    var status = box
      ? box.querySelector("[data-mlwiki-newsletter-status]")
      : null;
    var input = form.querySelector('input[type="email"]');
    var honeypot = form.querySelector('input[name="company"]');
    var button = form.querySelector('button[type="submit"]');
    if (!input || !button) {
      return;
    }

    function show(message, ok) {
      if (!status) {
        return;
      }
      status.textContent = message;
      status.className =
        "mlwiki-newsletter-status " + (ok ? "is-success" : "is-error");
      status.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = (input.value || "").trim();
      if (!email || (input.validity && !input.validity.valid)) {
        show(INVALID, false);
        input.focus();
        return;
      }
      button.disabled = true;
      fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          email: email,
          company: honeypot ? honeypot.value || "" : "",
          page: window.location.href,
        }),
      })
        .then(function () {
          if (typeof window.gtag === "function") {
            window.gtag("event", "newsletter_signup", { source: "mlwiki" });
          }
          show(SUCCESS, true);
          input.value = "";
          button.disabled = false;
        })
        .catch(function () {
          show(FAILED, false);
          button.disabled = false;
        });
    });
  }

  function start() {
    Array.prototype.forEach.call(
      document.querySelectorAll("form[data-mlwiki-newsletter-form]"),
      attach
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
