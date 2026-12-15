/* Mainspace Advisory — interaction layer */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* =========================================================================
     whenInView
     One rAF-throttled sweep drives every scroll effect on the page.
     IntersectionObserver was dropped here on purpose: it samples only when the
     browser delivers a callback, so an element that scrolls past between two
     deliveries (a flick on a phone, a jump to an anchor) never fires and stays
     invisible for good. A sweep cannot miss one, and the pending list shrinks
     to nothing as elements resolve.
     ========================================================================= */
  var pending = [];
  var queued = false;
  var MARGIN = 72;

  function sweep() {
    queued = false;
    var limit = window.innerHeight - MARGIN;

    for (var i = pending.length - 1; i >= 0; i--) {
      var entry = pending[i];
      if (entry.el.getBoundingClientRect().top <= limit) {
        pending.splice(i, 1);
        entry.run(entry.el);
      }
    }

    if (!pending.length) {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    }
  }

  function request() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(sweep);
  }

  function whenInView(el, run) {
    if (reduced) { run(el); return; }
    pending.push({ el: el, run: run });
  }

  function startSweeping() {
    if (!pending.length) return;
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    sweep();
    /* Fonts and lazy images change the layout, so sweep again once settled. */
    window.addEventListener("load", request);
    setTimeout(request, 400);
  }

  /* ---------------- mobile navigation ---------------- */
  var menuButton = document.querySelector(".menu-button");
  var nav = document.querySelector("#navigation");

  if (menuButton && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };

    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") === "false");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (menuButton.getAttribute("aria-expanded") !== "true") return;
      if (event.target.closest("#navigation, .menu-button")) return;
      setMenu(false);
    });
  }

  /* ---------------- sticky header state ---------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var syncHeader = function () {
      header.classList.toggle("is-stuck", window.scrollY > 12);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* ---------------- scroll progress ---------------- */
  var progress = document.querySelector(".progress span");
  if (progress && !reduced) {
    var tickProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    };
    tickProgress();
    window.addEventListener("scroll", tickProgress, { passive: true });
    window.addEventListener("resize", tickProgress);
  }

  /* ---------------- kinetic headings ----------------
     Split into words before anything is measured. Element children such as the
     brass-underlined word are moved across whole, so their markup survives. */
  document.querySelectorAll(".rt").forEach(function (heading) {
    var pieces = [];

    Array.prototype.slice.call(heading.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (chunk) {
          if (chunk.trim()) pieces.push({ text: chunk });
          else if (chunk) pieces.push({ space: true });
        });
      } else {
        pieces.push({ node: node });
      }
    });

    var frag = document.createDocumentFragment();
    var index = 0;

    pieces.forEach(function (piece) {
      if (piece.space) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      var shell = document.createElement("span");
      shell.className = "w";
      var inner = document.createElement("i");
      inner.style.transitionDelay = (index * 0.055).toFixed(3) + "s";
      if (piece.text) inner.textContent = piece.text;
      else inner.appendChild(piece.node);
      shell.appendChild(inner);
      frag.appendChild(shell);
      index++;
    });

    heading.textContent = "";
    heading.appendChild(frag);
  });

  /* ---------------- things that happen on first sight ---------------- */
  function markIn(el) { el.classList.add("is-in"); }

  document.querySelectorAll(".reveal, .rt, .motif").forEach(function (el) {
    whenInView(el, markIn);
  });

  document.querySelectorAll(".weight-bar b").forEach(function (bar) {
    whenInView(bar, function (el) {
      el.style.width = (el.dataset.w || 0) + "%";
    });
  });

  document.querySelectorAll(".gauge .bar").forEach(function (bar) {
    whenInView(bar, function (el) {
      var value = parseInt(el.dataset.v, 10) || 0;
      el.style.strokeDashoffset = 264 - (264 * value) / 100;
    });
  });

  document.querySelectorAll(".weight-num, .gauge-num").forEach(function (el) {
    whenInView(el, function (node) {
      var target = parseInt(node.dataset.n, 10) || 0;
      if (reduced) { node.textContent = target; return; }
      var started = null;
      var step = function (now) {
        if (started === null) started = now;
        var t = Math.min((now - started) / 1100, 1);
        node.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });

  startSweeping();

  /* ---------------- method page: active section ---------------- */
  var methodLinks = document.querySelectorAll(".method-nav a");
  if (methodLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    var sections = [];

    methodLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      byId[target.id] = link;
      sections.push(target);
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        methodLinks.forEach(function (link) { link.classList.remove("is-active"); });
        if (byId[entry.target.id]) byId[entry.target.id].classList.add("is-active");
      });
    }, { rootMargin: "-20% 0px -65% 0px" });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------------- hero parallax ---------------- */
  var heroBg = document.querySelector(".hero-bg");
  var hero = document.querySelector(".hero");
  if (heroBg && hero && !reduced) {
    heroBg.style.willChange = "transform";
    var heroQueued = false;

    var moveHero = function () {
      heroQueued = false;
      if (window.scrollY > hero.offsetHeight) return;
      var shift = Math.min(window.scrollY * 0.14, 70);
      heroBg.style.transform = "translate3d(0," + shift + "px,0) scale(1.14)";
    };

    moveHero();
    window.addEventListener("scroll", function () {
      if (heroQueued) return;
      heroQueued = true;
      requestAnimationFrame(moveHero);
    }, { passive: true });
  }

  /* ---------------- card spotlight ---------------- */
  if (fine && !reduced) {
    document.querySelectorAll(".service").forEach(function (card) {
      card.addEventListener("mousemove", function (event) {
        var box = card.getBoundingClientRect();
        card.style.setProperty("--mx", (event.clientX - box.left) + "px");
        card.style.setProperty("--my", (event.clientY - box.top) + "px");
      });
    });
  }

  /* ---------------- magnetic buttons ---------------- */
  if (fine && !reduced) {
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("mousemove", function (event) {
        var box = btn.getBoundingClientRect();
        var dx = (event.clientX - (box.left + box.width / 2)) / box.width;
        var dy = (event.clientY - (box.top + box.height / 2)) / box.height;
        btn.style.transform = "translate(" + (dx * 7).toFixed(2) + "px," + (dy * 5 - 2).toFixed(2) + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }
})();

/* ===========================================================================
   Notability check form
   No backend yet, so the form composes the enquiry and hands it to the
   visitor's email app. Validation messages come from the content spec.
   =========================================================================== */
(function () {
  "use strict";

  var form = document.querySelector("#notability-form");
  if (!form) return;

  var panelDone = document.querySelector("#nc-done");
  var doneTitle = document.querySelector("#nc-done-title");
  var draft = document.querySelector("#nc-draft");
  var sendLink = document.querySelector("#nc-send");
  var status = document.querySelector("#nc-status");
  var alertBox = document.querySelector("#form-alert");
  var mailbox = sendLink.getAttribute("href");

  var GENERIC_ERROR =
    'Something went wrong on our side. Please try again, or email us at ' +
    '<a href="mailto:contact@mainspaceadvisory.com">contact@mainspaceadvisory.com</a>.';

  function group(name) {
    return form.querySelector('[data-field="' + name + '"]');
  }

  function clearErrors() {
    form.querySelectorAll(".field-group").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
    alertBox.classList.remove("is-on");
    alertBox.innerHTML = "";
  }

  function flag(name) {
    var el = group(name);
    if (el) el.classList.add("is-invalid");
    return el;
  }

  /* Returns null for empty, false for unusable, otherwise the tidied URL. */
  function tidyUrl(value) {
    var raw = String(value || "").trim();
    if (!raw) return null;
    var candidate = /^https?:\/\//i.test(raw) ? raw : "https://" + raw;
    try {
      var url = new URL(candidate);
      if (url.hostname.indexOf(".") === -1) return false;
      return url.href;
    } catch (err) {
      return false;
    }
  }

  function looksLikeEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    try {
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var subject = String(data.get("subject") || "").trim();
      var failures = [];

      if (!looksLikeEmail(email)) failures.push("email");
      if (!subject) failures.push("subject");

      var existingLink = tidyUrl(data.get("existingLink"));
      if (existingLink === false) failures.push("existingLink");

      var coverage = [];
      var badCoverage = false;
      String(data.get("coverage") || "")
        .split(/\r?\n/)
        .forEach(function (line) {
          var tidy = tidyUrl(line);
          if (tidy === false) badCoverage = true;
          else if (tidy) coverage.push(tidy);
        });
      if (badCoverage) failures.push("coverage");

      if (!form.elements.consent.checked) failures.push("consent");

      if (failures.length) {
        failures.forEach(flag);
        var firstGroup = group(failures[0]);
        var firstMessage = firstGroup ? firstGroup.querySelector(".field-error") : null;
        alertBox.textContent = firstMessage
          ? firstMessage.textContent
          : "Please check the highlighted fields.";
        alertBox.classList.add("is-on");
        var focusable = firstGroup
          ? firstGroup.querySelector("input, textarea, select")
          : null;
        if (focusable) focusable.focus();
        return;
      }

      var lines = [
        "Notability check request",
        "",
        "Name: " + (name || "not given"),
        "Reply email: " + email,
        "Subject of the article: " + subject,
        "Type: " + (data.get("type") || "not given"),
        "Existing article or draft: " + (data.get("existing") || "not given")
      ];
      if (existingLink) lines.push("Link to it: " + existingLink);

      if (coverage.length) {
        lines.push("", "Best coverage (" + coverage.length + "):");
        coverage.slice(0, 10).forEach(function (link, i) {
          lines.push(i + 1 + ". " + link);
        });
        if (coverage.length > 10) {
          lines.push("(" + (coverage.length - 10) + " more links were left out; the form asks for ten.)");
        }
      }

      var notes = String(data.get("notes") || "").trim();
      if (notes) lines.push("", "Anything else:", notes);

      var heardFrom = String(data.get("heardFrom") || "").trim();
      if (heardFrom) lines.push("", "Heard about us from: " + heardFrom);

      lines.push(
        "",
        "I understand that Mainspace Advisory can't guarantee that Wikipedia will publish an article."
      );

      var body = lines.join("\n");
      draft.value = body;
      sendLink.href =
        mailbox +
        "?subject=" + encodeURIComponent("Notability check: " + subject) +
        "&body=" + encodeURIComponent(body.split("\n").join("\r\n"));

      form.hidden = true;
      panelDone.hidden = false;
      doneTitle.focus();
    } catch (err) {
      alertBox.innerHTML = GENERIC_ERROR;
      alertBox.classList.add("is-on");
    }
  });

  document.querySelector("#nc-edit").addEventListener("click", function () {
    panelDone.hidden = true;
    form.hidden = false;
    status.textContent = "";
    form.elements.subject.focus();
  });

  document.querySelector("#nc-copy").addEventListener("click", function () {
    var ok = function () { status.textContent = "Copied."; };
    var fallback = function () {
      draft.focus();
      draft.select();
      status.textContent = "Selected. Use your device's copy command.";
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(draft.value).then(ok, fallback);
    } else {
      fallback();
    }
  });

  /* Clear a field's error as soon as the visitor starts fixing it. */
  form.addEventListener("input", function (event) {
    var holder = event.target.closest(".field-group");
    if (holder) holder.classList.remove("is-invalid");
  });
  form.addEventListener("change", function (event) {
    var holder = event.target.closest(".field-group");
    if (holder) holder.classList.remove("is-invalid");
  });
})();

/* ===========================================================================
   Contact form. Same no-backend approach as the notability check.
   =========================================================================== */
(function () {
  "use strict";

  var form = document.querySelector("#contact-form");
  if (!form) return;

  var done = document.querySelector("#c-done");
  var title = document.querySelector("#c-done-title");
  var draft = document.querySelector("#c-draft");
  var send = document.querySelector("#c-send");
  var status = document.querySelector("#c-status");
  var alertBox = document.querySelector("#form-alert");
  var mailbox = send.getAttribute("href");

  function group(name) { return form.querySelector('[data-field="' + name + '"]'); }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.querySelectorAll(".field-group").forEach(function (el) { el.classList.remove("is-invalid"); });
    alertBox.classList.remove("is-on");
    alertBox.innerHTML = "";

    try {
      var data = new FormData(form);
      var email = String(data.get("email") || "").trim();
      var message = String(data.get("message") || "").trim();
      var failures = [];

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) failures.push("email");
      if (!message) failures.push("message");

      if (failures.length) {
        failures.forEach(function (n) {
          var el = group(n);
          if (el) el.classList.add("is-invalid");
        });
        var first = group(failures[0]);
        var msg = first ? first.querySelector(".field-error") : null;
        alertBox.textContent = msg ? msg.textContent : "Please check the highlighted fields.";
        alertBox.classList.add("is-on");
        var focusable = first ? first.querySelector("input, textarea, select") : null;
        if (focusable) focusable.focus();
        return;
      }

      var topic = data.get("topic") || "Something else";
      var lines = [
        "Name: " + (String(data.get("name") || "").trim() || "not given"),
        "Reply email: " + email
      ];
      var org = String(data.get("organisation") || "").trim();
      if (org) lines.push("Organisation: " + org);
      lines.push("What they need: " + topic, "", message);

      var body = lines.join("\n");
      draft.value = body;
      send.href = mailbox +
        "?subject=" + encodeURIComponent("Enquiry: " + topic) +
        "&body=" + encodeURIComponent(body.split("\n").join("\r\n"));

      form.hidden = true;
      done.hidden = false;
      title.focus();
    } catch (err) {
      alertBox.innerHTML = 'Something went wrong on our side. Please try again, or email us at ' +
        '<a href="mailto:contact@mainspaceadvisory.com">contact@mainspaceadvisory.com</a>.';
      alertBox.classList.add("is-on");
    }
  });

  document.querySelector("#c-edit").addEventListener("click", function () {
    done.hidden = true;
    form.hidden = false;
    status.textContent = "";
    form.elements.message.focus();
  });

  document.querySelector("#c-copy").addEventListener("click", function () {
    var ok = function () { status.textContent = "Copied."; };
    var fallback = function () {
      draft.focus();
      draft.select();
      status.textContent = "Selected. Use your device's copy command.";
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(draft.value).then(ok, fallback);
    } else { fallback(); }
  });

  form.addEventListener("input", function (event) {
    var holder = event.target.closest(".field-group");
    if (holder) holder.classList.remove("is-invalid");
  });
})();
