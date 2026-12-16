(function () {
  try {
    if (/bot|crawl|spider|slurp/i.test(navigator.userAgent)) return;
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    var dutch = /^nl\b/i.test(first);
    var onEn = location.pathname.indexOf("/en") === 0;
    if (dutch && onEn) location.replace("/" + location.hash);
    else if (!dutch && !onEn) location.replace("/en/" + location.hash);
  } catch (e) {}
})();
