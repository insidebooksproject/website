// Mobile menu, plus friendly messages for links and forms that still point
// at a placeholder (any href/action starting with "#TODO-").
(function () {
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("mobile-menu");
  if (burger && menu) {
    var setOpen = function (open) {
      menu.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);
    };
    burger.addEventListener("click", function () {
      setOpen(menu.hidden);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && !menu.hidden) setOpen(false);
    });
  }

  var isPlaceholder = function (url) {
    return typeof url === "string" && url.indexOf("#TODO-") === 0;
  };

  document.querySelectorAll("form.newsletter-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if (!isPlaceholder(form.getAttribute("action"))) return;
      e.preventDefault();
      var status = form.parentNode.querySelector(".newsletter-status");
      if (status) {
        status.textContent = "Newsletter signup isn't connected yet.";
        status.hidden = false;
      }
    });
  });

  document.querySelectorAll("a[href^='#TODO-']").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var box = link.closest("div") || document;
      var note = box.querySelector(".placeholder-note");
      if (note) note.hidden = false;
    });
  });
})();
