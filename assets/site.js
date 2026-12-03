/* Mallow Cage site: the share action, the price link and the gameplay clip.
   First-party, no network requests, no storage, nothing collected. */
(() => {
  'use strict';

  // Share: the native share sheet where there is one, otherwise copy the link.
  // Without JS each share link is a plain mailto: draft, so it still works.
  const status = document.getElementById('share-status');
  const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
  const data = {
    title: 'Mallow Cage',
    text: 'Mallow Cage, a cozy 3D puzzle for iPhone, coming soon: tilt the cage and toast every marshmallow golden.',
    url,
  };

  const copied = (link) => {
    const label = link.querySelector('[data-share-label]');
    if (status) status.textContent = 'Link copied. Paste it to a friend.';
    if (!label) return;
    link.style.minWidth = `${link.offsetWidth}px`; // keep the button's size while the label is short
    label.textContent = 'Link copied';
    clearTimeout(link.copiedTimer);
    link.copiedTimer = setTimeout(() => {
      label.textContent = label.dataset.text;
      link.style.minWidth = '';
      if (status) status.textContent = '';
    }, 2600);
  };

  for (const link of document.querySelectorAll('[data-share]')) {
    const label = link.querySelector('[data-share-label]');
    if (label) label.dataset.text = label.textContent;
    link.addEventListener('click', async (event) => {
      event.preventDefault();
      if (navigator.share) {
        try {
          await navigator.share(data);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return; // the visitor closed the sheet
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        copied(link);
      } catch {
        location.href = link.href; // no share sheet, no clipboard: open the mail draft
      }
    });
  }

  // "Price" in the nav: make sure the answer is open when you land on it.
  for (const a of document.querySelectorAll('a[href="#price"]')) {
    a.addEventListener('click', () => {
      const answer = document.getElementById('price');
      if (answer) answer.open = true;
    });
  }

  // Gameplay clip: plays muted and looped only while on screen, never with
  // prefers-reduced-motion (the still poster stays), and always has a pause button.
  const clip = document.querySelector('[data-clip]');
  if (clip) {
    const video = clip.querySelector('video');
    const button = clip.querySelector('[data-clip-toggle]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pausedByVisitor = reduce.matches;

    const show = (playing) => {
      button.dataset.state = playing ? 'playing' : 'paused';
      button.setAttribute('aria-label', playing ? 'Pause the clip' : 'Play the clip');
    };
    const play = () => {
      video.preload = 'auto';
      const started = video.play();
      if (started) {
        started.then(() => show(true)).catch((err) => {
          show(false);
          if (err && err.name === 'NotSupportedError') button.hidden = true; // no playable source: keep the poster
        });
      }
    };

    button.hidden = false;
    show(false);
    button.addEventListener('click', () => {
      if (video.paused) {
        pausedByVisitor = false;
        play();
      } else {
        pausedByVisitor = true;
        video.pause();
        show(false);
      }
    });
    reduce.addEventListener?.('change', () => {
      if (reduce.matches && !video.paused) {
        pausedByVisitor = true;
        video.pause();
        show(false);
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (!pausedByVisitor) play();
        } else if (!video.paused) {
          video.pause();
          show(false);
        }
      }, { rootMargin: '120px' }).observe(video);
    }
  }
})();
