(function () {
  var top = document.querySelector(".top"), menu = document.querySelector(".menu");
  if (menu) menu.addEventListener("click", function () {
    var open = top.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Menu";
  });

  var box = document.getElementById("count");
  if (!box) return;
  var start = Date.parse("2027-02-22T10:00:00-08:00"), end = Date.parse("2027-03-01T23:59:00-08:00");
  var out = box.querySelectorAll("b");
  function tick() {
    var now = Date.now(), s = Math.floor((start - now) / 1000);
    if (s <= 0) {
      box.hidden = true;
      document.getElementById("fest-note").textContent = now < end ? "The demo is live on Steam right now." : "Next Fest is over. Join the Discord for what comes next.";
      return;
    }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (n, i) {
      out[i].textContent = i ? String(n).padStart(2, "0") : n;
    });
    setTimeout(tick, 1000);
  }
  tick();
})();
