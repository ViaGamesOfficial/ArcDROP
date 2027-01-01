(function () {
  // The web app URL from Apps Script (Docs/WebsiteNDA/SETUP.md). It ends in /exec.
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbx4KkBC6waOnKJ4snYQUHxpNzVLukloK5SPvpTjIKAvd_HsswLDjsgScdl6dsTpyqhL/exec";

  var form = document.getElementById("nda-form"), error = document.getElementById("nda-error");
  var button = form.querySelector("button"), done = document.getElementById("nda-done");
  var field = form.elements;

  function tidy(s) { return s.trim().replace(/\s+/g, " "); }
  function fail(text) { error.textContent = text; error.hidden = false; }

  if (!ENDPOINT) {
    button.disabled = true;
    fail("Signing is not open yet. Please check back soon.");
    return;
  }

  function matchSignature() {
    var same = tidy(field.signature.value).toLowerCase() === tidy(field.name.value).toLowerCase();
    field.signature.setCustomValidity(same ? "" : "Type your name exactly as you entered it above.");
  }
  field.name.addEventListener("input", matchSignature);
  field.signature.addEventListener("input", matchSignature);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    error.hidden = true;
    button.disabled = true;
    button.textContent = "Submitting";
    var email = tidy(field.email.value);

    // Sent as plain text on purpose: Apps Script cannot answer the preflight request that JSON would trigger.
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name: tidy(field.name.value), email: email, location: tidy(field.location.value),
        discord: tidy(field.discord.value), signature: tidy(field.signature.value),
        adult: field.adult.checked, agree: field.agree.checked, website: field.website.value,
        agreement: document.getElementById("agreement").textContent
      })
    }).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) throw { shown: r.error };
      form.hidden = true;
      document.getElementById("nda-result").textContent = r.emailed
        ? "Thank you. Your signed copy is on its way to " + email + "."
        : "Thank you. Your signature is saved, but the email with your copy could not be sent. Ask for it on Discord.";
      done.hidden = false;
      done.querySelector("h2").focus();
    }).catch(function (err) {
      fail(err.shown || "We could not confirm that your signature was received. Check your connection and try again.");
      button.disabled = false;
      button.textContent = "Sign and submit";
    });
  });
})();
