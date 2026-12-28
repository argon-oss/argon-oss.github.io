(function () {
  'use strict';
  var buttons = document.querySelectorAll('.copy-btn[data-copy]');
  if (!buttons.length || !navigator.clipboard || !navigator.clipboard.writeText) return;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var original = button.textContent;
      navigator.clipboard.writeText(text).then(function () {
        button.textContent = 'Copied';
      }, function () {
        button.textContent = 'Copy failed';
      }).then(function () {
        window.setTimeout(function () { button.textContent = original; }, 1800);
      });
    });
  });
}());
