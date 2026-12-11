/* Bagel Tennis — shared header, footer and behaviour for every page.
   Each page loads this once, right after <body>. To change the menu, the
   promo banner, the footer or the contact links, edit them here. */
(function () {
  var WHATSAPP = 'https://wa.me/6589917741';
  var EMAIL = 'bageltennissg@gmail.com';
  var INSTAGRAM = 'https://www.instagram.com/bageltennis.sg/';
  var FACEBOOK = 'https://www.facebook.com/people/Bagel-Tennis-Singapore/61573339454602/';
  var TIKTOK = 'https://www.tiktok.com/@bageltennis.sg';

  var NAV = [
    ['/home', 'Home'],
    ['/home#about', 'About'],
    ['/philosophy', 'Philosophy'],
    ['/pricing', 'Pricing'],
    ['/sparrers', 'Sparrers'],
    ['/contact', 'Contact']
  ];

  var PROMO = {
    tag: 'Limited Time',
    text: 'Discounted trial sparring session available for first-timers — limited time only! WhatsApp us to book your session now!'
  };

  document.documentElement.classList.add('js-reveal-ready');

  // Which menu item is the current page ("/sparrers", "/sparrers.html" and "/" all work)
  var page = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/home';
  if (page === '/index') page = '/home';

  function navLink(item) {
    return '<a href="' + item[0] + '"' + (item[0] === page ? ' class="active"' : '') + '>' + item[1] + '</a>';
  }

  var header =
    '<nav>' +
      '<div class="nav-logo"><a href="/home"><img src="images/logos/logo main clear.png" alt="Bagel Tennis"></a></div>' +
      '<ul class="nav-links">' + NAV.map(function (i) { return '<li>' + navLink(i) + '</li>'; }).join('') + '</ul>' +
      '<button class="nav-hamburger" aria-label="Toggle menu"><span></span><span></span><span></span></button>' +
    '</nav>' +
    '<div class="mobile-menu">' + NAV.map(navLink).join('') + '</div>';

  // Promo banner. Closing it hides it on every page until the promo text changes.
  var PROMO_KEY = 'bt-promo-closed';
  var promoClosed = false;
  try { promoClosed = localStorage.getItem(PROMO_KEY) === PROMO.text; } catch (e) {}
  if (!promoClosed) {
    header +=
      '<div class="promo-bar">' +
        '<a href="' + WHATSAPP + '" class="promo-banner">' +
          '<span class="promo-tag">' + PROMO.tag + '</span>' +
          '<span>' + PROMO.text + '</span>' +
          '<span class="promo-arrow">→</span>' +
        '</a>' +
        '<button class="promo-close" aria-label="Close banner">&times;</button>' +
      '</div>';
  }

  var footerNav = NAV.map(function (i) {
    return '<li><a href="' + i[0] + '">' + (i[1] === 'About' ? 'About Us' : i[1]) + '</a></li>';
  }).join('');

  var footer =
    '<footer>' +
      '<div class="footer-logo">' +
        '<img src="images/logos/logo alt clear.png" alt="Bagel Tennis">' +
        '<p>Tennis sparring services in Singapore. Accelerate your tennis growth here.</p>' +
      '</div>' +
      '<div class="footer-col"><h5>Navigation</h5><ul>' + footerNav + '</ul></div>' +
      '<div class="footer-col"><h5>Contact</h5><ul>' +
        '<li><a href="' + WHATSAPP + '"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a></li>' +
        '<li><a href="mailto:' + EMAIL + '"><i class="fa-solid fa-envelope"></i> Email</a></li>' +
      '</ul></div>' +
      '<div class="footer-col"><h5>Socials</h5><ul>' +
        '<li><a href="' + INSTAGRAM + '"><i class="fa-brands fa-instagram"></i> Instagram</a></li>' +
        '<li><a href="' + FACEBOOK + '"><i class="fa-brands fa-facebook"></i> Facebook</a></li>' +
        '<li><a href="' + TIKTOK + '"><i class="fa-brands fa-tiktok"></i> TikTok</a></li>' +
      '</ul></div>' +
    '</footer>' +
    '<div class="footer-bottom">' +
      '<p>© ' + new Date().getFullYear() + ' Bagel Tennis. All rights reserved.</p>' +
      '<div class="social-links">' +
        '<a href="' + WHATSAPP + '" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
        '<a href="' + INSTAGRAM + '" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>' +
        '<a href="' + FACEBOOK + '" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>' +
        '<a href="' + TIKTOK + '" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>' +
      '</div>' +
    '</div>' +
    '<a href="' + WHATSAPP + '" class="whatsapp-float" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>';

  // The header goes in straight away (this script runs before the page content),
  // so there is no flash of a page without its menu.
  document.currentScript.insertAdjacentHTML('afterend', header);

  // Keep the menu and page content just below the banner, however tall it wraps on small screens.
  var rootStyle = document.documentElement.style;
  var promoBar = document.querySelector('.promo-bar');
  function setPromoHeight(px) { rootStyle.setProperty('--promo-h', px + 'px'); }
  if (promoBar) {
    setPromoHeight(promoBar.offsetHeight);
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { setPromoHeight(promoBar.offsetHeight); }).observe(promoBar);
    }
    promoBar.querySelector('.promo-close').addEventListener('click', function () {
      try { localStorage.setItem(PROMO_KEY, PROMO.text); } catch (e) {}
      promoBar.remove();
      setPromoHeight(0);
    });
  } else {
    setPromoHeight(0);
  }

  var nav = document.querySelector('nav');
  window.addEventListener('scroll', function () {
    nav.style.boxShadow = window.scrollY > 20 ? '0 4px 20px rgba(0,0,0,0.1)' : 'none';
  });

  // Hamburger menu
  var hamburger = document.querySelector('.nav-hamburger');
  var mobileMenu = document.querySelector('.mobile-menu');
  function setMenu(open) {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  hamburger.addEventListener('click', function () { setMenu(!mobileMenu.classList.contains('open')); });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', footer);

    // Scroll reveal
    var revealEls = document.querySelectorAll('.reveal, .reveal-group');
    if (!revealEls.length) return;
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  });
})();
