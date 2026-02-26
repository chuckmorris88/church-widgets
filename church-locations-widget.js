/**
 * ChurchWidget — Multi-location campus card widget
 * Host this file once. Embed anywhere. Configure per page.
 * Usage: ChurchWidget.init({ ... })
 */
(function (global) {
  "use strict";

  var FONT_URL =
    "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap";

  function injectFonts() {
    if (document.getElementById("cw-fonts")) return;
    var link = document.createElement("link");
    link.id = "cw-fonts";
    link.rel = "stylesheet";
    link.href = FONT_URL;
    document.head.appendChild(link);
  }

  function injectStyles(primaryColor) {
    if (document.getElementById("cw-styles")) return;
    var css = [
      "#cw-root { font-family: 'DM Sans', sans-serif; padding: 56px 24px; background: #faf8f5; }",
      "#cw-root .cw-eyebrow { text-align:center; font-size:11px; letter-spacing:.22em; text-transform:uppercase; color:" + primaryColor + "; margin-bottom:10px; }",
      "#cw-root .cw-heading { text-align:center; font-family:'Playfair Display',serif; font-size:clamp(1.6rem,3vw,2.4rem); color:#1a1a1a; margin-bottom:10px; font-weight:700; }",
      "#cw-root .cw-sub { text-align:center; color:#888; font-size:15px; max-width:480px; margin:0 auto 48px; line-height:1.65; }",
      "#cw-root .cw-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:22px; max-width:960px; margin:0 auto; }",
      "#cw-root .cw-card { background:#fff; border-radius:14px; overflow:hidden; box-shadow:0 4px 18px rgba(0,0,0,.07); transition:transform .2s,box-shadow .2s; display:flex; flex-direction:column; }",
      "#cw-root .cw-card:hover { transform:translateY(-5px); box-shadow:0 16px 40px rgba(0,0,0,.13); }",
      "#cw-root .cw-card-bar { height:4px; }",
      "#cw-root .cw-card-body { padding:26px 26px 24px; flex:1; display:flex; flex-direction:column; gap:0; }",
      "#cw-root .cw-campus-label { font-size:11px; letter-spacing:.2em; text-transform:uppercase; font-weight:600; margin-bottom:4px; }",
      "#cw-root .cw-neighborhood { font-size:13px; color:#aaa; margin-bottom:20px; }",
      "#cw-root .cw-divider { height:1px; background:#f0ece6; margin-bottom:18px; }",
      "#cw-root .cw-section-label { font-size:11px; letter-spacing:.15em; text-transform:uppercase; color:#bbb; margin-bottom:8px; }",
      "#cw-root .cw-time { font-family:'Playfair Display',serif; font-size:16px; font-weight:600; color:#1a1a1a; margin-bottom:3px; }",
      "#cw-root .cw-address { font-size:14px; color:#444; line-height:1.6; margin-bottom:2px; }",
      "#cw-root .cw-city { font-size:14px; color:#888; margin-bottom:2px; }",
      "#cw-root .cw-phone { font-size:13px; color:#bbb; margin-bottom:16px; }",
      "#cw-root .cw-dir-link { font-size:13px; font-weight:500; text-decoration:none; margin-bottom:0; }",
      "#cw-root .cw-dir-link:hover { text-decoration:underline; }",
      "#cw-root .cw-spacer { flex:1; min-height:16px; }",
      "#cw-root .cw-cta-wrap { text-align:center; margin-top:44px; }",
      "#cw-root .cw-cta-btn { display:inline-block; color:#fff; padding:14px 52px; border-radius:999px; font-weight:600; font-size:15px; text-decoration:none; letter-spacing:.03em; box-shadow:0 4px 20px rgba(0,0,0,.15); transition:opacity .15s,transform .15s; }",
      "#cw-root .cw-cta-btn:hover { opacity:.88; transform:scale(1.02); }",
      "#cw-root .cw-cta-note { color:#aaa; font-size:13px; margin-top:13px; }",
    ].join("\n");
    var style = document.createElement("style");
    style.id = "cw-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "style" && typeof attrs[k] === "object") {
          Object.assign(node.style, attrs[k]);
        } else if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach(function (c) {
        if (c == null) return;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return node;
  }

  function buildCard(loc) {
    var card = el("div", { className: "cw-card" });

    // Accent bar
    card.appendChild(el("div", { className: "cw-card-bar", style: { background: loc.accent || "#333" } }));

    var body = el("div", { className: "cw-card-body" });

    // Campus name + neighborhood
    body.appendChild(el("p", { className: "cw-campus-label", style: { color: loc.accent || "#333" } }, (loc.name || "") + " Campus"));
    body.appendChild(el("p", { className: "cw-neighborhood" }, loc.neighborhood || ""));
    body.appendChild(el("div", { className: "cw-divider" }));

    // Service times
    body.appendChild(el("p", { className: "cw-section-label" }, "Service Times"));
    (loc.times || []).forEach(function (t) {
      body.appendChild(el("p", { className: "cw-time" }, t));
    });
    body.appendChild(el("div", { className: "cw-divider", style: { marginTop: "16px" } }));

    // Address
    body.appendChild(el("p", { className: "cw-section-label" }, "Address"));
    body.appendChild(el("p", { className: "cw-address" }, loc.address || ""));
    body.appendChild(el("p", { className: "cw-city" }, loc.city || ""));
    body.appendChild(el("p", { className: "cw-phone" }, loc.phone || ""));

    // Directions link
    if (loc.mapUrl) {
      var dirLink = el("a", {
        className: "cw-dir-link",
        href: loc.mapUrl,
        target: "_blank",
        rel: "noreferrer",
        style: { color: loc.accent || "#333" },
      }, "↗ Get Directions");
      body.appendChild(dirLink);
    }

    body.appendChild(el("div", { className: "cw-spacer" }));
    card.appendChild(body);
    return card;
  }

  function render(config) {
    var targetId = config.targetId || "cw-widget";
    var container = document.getElementById(targetId);
    if (!container) {
      console.warn("ChurchWidget: no element found with id #" + targetId);
      return;
    }

    var primaryColor = config.primaryColor || "#1a3a4a";
    var planUrl      = config.planVisitUrl || "#";
    var heading      = config.heading      || "Service Times & Locations";
    var subheading   = config.subheading   || "We'd love to welcome you at any of our campuses this Sunday.";
    var ctaLabel     = config.ctaLabel     || "Plan Your Visit 🎉";
    var ctaNote      = config.ctaNote      || "We'd love to see you this Sunday — just let us know you're coming.";
    var locations    = config.locations    || [];

    injectFonts();
    injectStyles(primaryColor);

    var root = el("div", { id: "cw-root" });

    // Header
    root.appendChild(el("p", { className: "cw-eyebrow" }, "Find Your Campus"));
    root.appendChild(el("h2", { className: "cw-heading" }, heading));
    root.appendChild(el("p", { className: "cw-sub" }, subheading));

    // Cards grid
    var grid = el("div", { className: "cw-grid" });
    locations.forEach(function (loc) { grid.appendChild(buildCard(loc)); });
    root.appendChild(grid);

    // Single CTA
    var ctaWrap = el("div", { className: "cw-cta-wrap" });
    var ctaBtn = el("a", {
      className: "cw-cta-btn",
      href: planUrl,
      style: { background: primaryColor },
    }, ctaLabel);
    ctaWrap.appendChild(ctaBtn);
    ctaWrap.appendChild(el("p", { className: "cw-cta-note" }, ctaNote));
    root.appendChild(ctaWrap);

    container.innerHTML = "";
    container.appendChild(root);
  }

  // Public API
  global.ChurchWidget = { init: render };
})(window);
