// Minimal static-site JS: mobile nav toggle only.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', function () {
    links.classList.toggle('open');
    var open = links.classList.contains('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // Close menu when a link is clicked (mobile).
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) links.classList.remove('open');
  });
})();
