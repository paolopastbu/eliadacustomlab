/* Plays the hand-drawn icon animations (Lottie, SVG renderer, looping) */
(function () {
  if (!window.lottie || !window.ICON_ANIMATIONS) return;
  document.querySelectorAll('.icon[data-lottie]').forEach(function (el) {
    var data = window.ICON_ANIMATIONS[el.dataset.lottie];
    if (!data) return;
    var anim = window.lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: data
    });
    anim.addEventListener('DOMLoaded', function () {
      var poster = el.querySelector('.icon__poster');
      if (poster) poster.remove();
    });
  });
})();
