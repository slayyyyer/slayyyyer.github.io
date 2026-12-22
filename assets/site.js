/* Scroll parallax for the scene, panes and watermark; pointer parallax in the hero. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var scrollItems = Array.prototype.slice.call(document.querySelectorAll("[data-speed]"));
  var mouseItems = Array.prototype.slice.call(document.querySelectorAll("[data-mouse]"));
  var hero = document.querySelector(".hero");
  var scrollQueued = false;
  var pointerQueued = false;
  var pointerX = 0;
  var pointerY = 0;

  function applyScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;

    if (!reduceMotion) {
      scrollItems.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-speed")) || 0;
        el.style.setProperty("--par", (y * speed).toFixed(2) + "px");
      });
    }

    document.body.classList.toggle("is-scrolled", y > 140);
    scrollQueued = false;
  }

  function onScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(applyScroll);
    }
  }

  function applyPointer() {
    mouseItems.forEach(function (el) {
      var depth = parseFloat(el.getAttribute("data-mouse")) || 0;
      el.style.setProperty("--mx", (pointerX * -depth).toFixed(2) + "px");
      el.style.setProperty("--my", (pointerY * -depth).toFixed(2) + "px");
    });

    pointerQueued = false;
  }

  if (hero && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;

      if (!pointerQueued) {
        pointerQueued = true;
        window.requestAnimationFrame(applyPointer);
      }
    }, { passive: true });

    hero.addEventListener("pointerleave", function () {
      pointerX = 0;
      pointerY = 0;
      applyPointer();
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  applyScroll();

  /* Blue or pink glitter. The head script applies a saved choice before first paint;
     this shows the switch (it does nothing without JS) and keeps the choice. */
  var themeSwitch = document.querySelector(".themeswitch");
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function setTheme(pink, save) {
    if (pink) root.setAttribute("data-theme", "pink");
    else root.removeAttribute("data-theme");
    themeSwitch.setAttribute("aria-pressed", pink ? "true" : "false");
    if (themeColor) themeColor.setAttribute("content", pink ? "#fbd3e4" : "#dbeaf7");
    if (save) {
      try { localStorage.setItem("theme", pink ? "pink" : "blue"); } catch (error) { /* private mode */ }
    }
  }

  if (themeSwitch) {
    setTheme(root.getAttribute("data-theme") === "pink", false);
    themeSwitch.hidden = false;
    themeSwitch.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") !== "pink", true);
    });
  }

  /* Filter the projects page by group. The buttons stay hidden without JS, so every card shows. */
  var filters = document.querySelector(".filters");

  if (filters) {
    var filterButtons = Array.prototype.slice.call(filters.querySelectorAll("button"));
    var groups = Array.prototype.slice.call(document.querySelectorAll(".group"));

    filters.hidden = false;
    filters.addEventListener("click", function (event) {
      var chosen = event.target.closest("button");
      if (!chosen) return;
      var name = chosen.getAttribute("data-filter");

      filterButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button === chosen));
      });
      groups.forEach(function (group) { group.hidden = name !== "" && group.id !== name; });
    });
  }

  /* Leave the projects page the way the visitor arrived: if they came from this site,
     step back through history so the browser restores their homepage section and scroll.
     The link's own href stays as the fallback for a cold arrival or a modified click. */
  var pageback = document.querySelector(".pageback");
  var referrer = null;

  if (pageback && document.referrer) {
    try { referrer = new URL(document.referrer); } catch (error) { referrer = null; }
  }

  if (referrer && referrer.origin === location.origin
      && referrer.pathname.replace(/index\.html$/, "") === "/"
      && window.history.length > 1) {
    pageback.addEventListener("click", function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      window.history.back();
    });
  }
})();
