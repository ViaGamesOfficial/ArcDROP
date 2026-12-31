(function () {
  var top = document.querySelector(".top"), menu = document.querySelector(".menu");
  if (menu) menu.addEventListener("click", function () {
    var open = top.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Menu";
  });

  // Fascination loops: load and play only while on screen. Visitors who ask for less motion get a play button.
  var loops = document.querySelectorAll("video.loop");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    loops.forEach(function (v) { v.controls = true; });
    return;
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return e.target.pause();
      var started = e.target.play();
      if (started) started.catch(function (err) { if (err.name === "NotAllowedError") e.target.controls = true; });
    });
  }, { threshold: 0.25 });
  loops.forEach(function (v) { seen.observe(v); });
})();
