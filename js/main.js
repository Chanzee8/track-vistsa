(function () {
  "use strict";

  var phone = "918988928171";
  var phoneDisplay = "+91 89889 28171";
  var email = "trackvista446@gmail.com";
  var instagram = "https://instagram.com/track_vista";
  var tagline = "Where Every Turn Finds a Peak";
  var pageDepth = document.body.dataset.service ? "../" : "";
  var serviceLinks = [
    ["Honeymoon package", "honeymoon.html"], ["Solo travel", "solo-travel.html"],
    ["Trekking", "trekking.html"], ["Hiking", "hiking.html"], ["Stay", "stay.html"],
    ["Taxi", "bus.html"], ["Educational tour", "educational-tour.html"],
    ["Pilgrim tour", "pilgrim-tour.html"], ["Live Tour and Event", "live-tour.html"]
  ];
  var photoCount = 45;
  var mediaGallery = document.getElementById("media-gallery");
  if (mediaGallery) {
    var photoCategories = {
      stays: [20, 34],
      drives: [2, 4, 16, 24, 25, 26, 27, 31, 35, 39, 40, 44]
    };
    var videoCategories = ["treks", "treks", "treks", "drives", "stays", "treks", "treks", "treks", "treks", "drives", "drives", "drives"];
    function galleryCategory(index) {
      if (photoCategories.stays.indexOf(index) !== -1) return "stays";
      if (photoCategories.drives.indexOf(index) !== -1) return "drives";
      return "treks";
    }
    var galleryPhotos = Array.from({ length: photoCount }, function (_, index) {
      var number = String(index + 1).padStart(2, "0");
      var category = galleryCategory(index + 1);
      var caption = "Himachal Pradesh · Photo " + number;
      return '<button class="gallery-card gallery-photo" type="button" data-gallery-kind="photo" data-category="' + category + '" data-src="' + pageDepth + 'assets/images/himachal/himachal-' + number + '.jpg" data-caption="' + caption + '" aria-label="View ' + caption + '"><img loading="lazy" decoding="async" src="' + pageDepth + 'assets/images/himachal/himachal-' + number + '.jpg" alt="' + caption + '"><span class="gallery-card-tag">Photo</span><span class="gallery-card-open" aria-hidden="true">↗</span><span class="gallery-card-caption">' + caption + '</span></button>';
    });
    var galleryVideos = Array.from({ length: 12 }, function (_, index) {
      var number = String(index + 1).padStart(2, "0");
      var caption = "Himachal Pradesh · Field clip " + number;
      return '<button class="gallery-card gallery-video" type="button" data-gallery-kind="video" data-category="' + videoCategories[index] + '" data-src="' + pageDepth + 'assets/videos/gallery/trackvista-reel-' + number + '.mp4" data-poster="' + pageDepth + 'assets/images/himachal/himachal-clip-' + number + '.jpg" data-caption="' + caption + '" aria-label="Play ' + caption + '"><video class="gallery-card-preview" muted playsinline preload="none" poster="' + pageDepth + 'assets/images/himachal/himachal-clip-' + number + '.jpg" aria-hidden="true"></video><span class="gallery-play-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 10 6-10 6z"/></svg></span><span class="gallery-card-tag">Video · Reels</span><span class="gallery-card-caption">' + caption + '</span></button>';
    });
    var galleryItems = [];
    var videoIndex = 0;
    galleryPhotos.forEach(function (photo, index) {
      galleryItems.push(photo);
      if ((index + 1) % 4 === 0 || index === galleryPhotos.length - 1) {
        if (videoIndex < galleryVideos.length) galleryItems.push(galleryVideos[videoIndex++]);
      }
    });
    while (videoIndex < galleryVideos.length) galleryItems.push(galleryVideos[videoIndex++]);
    mediaGallery.innerHTML = galleryItems.join("");
    var galleryFilters = document.querySelectorAll(".gallery-filter");
    galleryFilters.forEach(function (filter) {
      filter.addEventListener("click", function () {
        var selected = filter.dataset.filter;
        galleryFilters.forEach(function (button) {
          var active = button === filter;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });
        mediaGallery.querySelectorAll(".gallery-card").forEach(function (card) {
          card.hidden = selected !== "all" && (selected === "videos" ? card.dataset.galleryKind !== "video" : card.dataset.category !== selected);
        });
      });
    });
    var lightbox = document.getElementById("gallery-lightbox");
    var lightboxImage = document.getElementById("gallery-lightbox-image");
    var lightboxVideo = document.getElementById("gallery-lightbox-video");
    var lightboxCaption = document.getElementById("gallery-lightbox-caption");
    var soundToggle = document.getElementById("gallery-sound-toggle");
    var closeLightbox = lightbox && lightbox.querySelector(".gallery-lightbox-close");
    if (lightbox && lightboxImage && lightboxVideo && lightboxCaption && soundToggle && closeLightbox) {
      mediaGallery.addEventListener("click", function (event) {
        var card = event.target.closest(".gallery-card");
        if (!card) return;
        lightboxCaption.textContent = card.dataset.caption;
        lightboxImage.hidden = true;
        lightboxVideo.hidden = true;
        soundToggle.hidden = card.dataset.galleryKind !== "video";
        if (card.dataset.galleryKind === "video") {
          lightboxVideo.src = card.dataset.src;
          lightboxVideo.poster = card.dataset.poster;
          lightboxVideo.muted = true;
          soundToggle.textContent = "Turn sound on";
          soundToggle.setAttribute("aria-pressed", "false");
          lightboxVideo.hidden = false;
        } else {
          lightboxImage.src = card.dataset.src;
          lightboxImage.alt = card.dataset.caption;
          lightboxImage.hidden = false;
        }
        lightbox.showModal();
      });
      soundToggle.addEventListener("click", function () {
        lightboxVideo.muted = !lightboxVideo.muted;
        soundToggle.textContent = lightboxVideo.muted ? "Turn sound on" : "Mute sound";
        soundToggle.setAttribute("aria-pressed", String(!lightboxVideo.muted));
      });
      function dismissLightbox() {
        lightboxVideo.pause();
        lightboxVideo.removeAttribute("src");
        lightboxVideo.load();
        lightboxImage.removeAttribute("src");
        soundToggle.setAttribute("aria-pressed", "false");
      }
      closeLightbox.addEventListener("click", function () { lightbox.close(); });
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) lightbox.close();
      });
      lightbox.addEventListener("close", dismissLightbox);
    }
  }
  var serviceMenu = serviceLinks.map(function (item) {
    return '<a href="' + pageDepth + 'pages/' + item[1] + '">' + item[0] + '</a>';
  }).join("");
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = '<header class="site-header' + (document.body.dataset.service ? ' header-solid' : '') + '"><div class="nav-inner">' +
      '<a class="brand" href="' + pageDepth + 'index.html" aria-label="Track Vista home"><img class="brand-logo" src="' + pageDepth + 'assets/images/track-vista-logo.webp" alt=""><span class="brand-copy"><strong>Track Vista</strong><span class="brand-tagline">' + tagline + '</span></span></a>' +
      '<button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">☰</button>' +
      '<nav class="nav-links" aria-label="Main navigation"><a href="' + pageDepth + 'index.html">Home</a><details class="nav-dropdown"><summary>Services</summary><div class="dropdown-menu">' + serviceMenu + '</div></details><a href="' + pageDepth + 'index.html#trails">Popular Treks</a><a href="' + pageDepth + 'pages/gallery.html">Gallery</a><a href="' + pageDepth + 'index.html#estimator">Price Estimator</a><a href="' + pageDepth + 'index.html#contact">Contact</a></nav>' +
      '<a class="nav-cta" data-wa="Hello Track Vista, I’d like to plan a Himachal trip." href="#"><span>Book on WhatsApp ↗</span><small>' + phoneDisplay + ' · WhatsApp Messages Only (No Calls)</small></a></div></header>';
  }
  function renderVideoGallery() {
    var clips = Array.from({ length: 12 }, function (_, index) {
      var number = String(index + 1).padStart(2, "0");
      return '<figure class="video-card"><video controls muted playsinline preload="none" poster="' + pageDepth + 'assets/images/himachal/himachal-clip-' + number + '.jpg"><source src="' + pageDepth + 'assets/videos/himachal/clip-' + number + '.mp4" type="video/mp4">Your browser does not support HTML video.</video><figcaption>Himachal Pradesh · Field clip ' + number + ' · audio removed</figcaption></figure>';
    }).join("");
    return '<section class="video-journal"><p class="eyebrow">On the ground</p><h2>Himachal in <em>motion.</em></h2><p class="image-disclaimer">Twelve supplied clips, encoded without audio. Select play to view; clips do not autoplay.</p><div class="video-grid">' + clips + '</div></section>';
  }
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = '<footer class="site-footer" id="contact"><div class="wrap footer-main"><div class="footer-brand"><a class="brand" href="' + pageDepth + 'index.html"><img class="brand-logo" src="' + pageDepth + 'assets/images/track-vista-logo.webp" alt=""><span class="brand-copy"><strong>Track Vista</strong><span class="brand-tagline">' + tagline + '</span></span></a><p>Local knowledge for mountain days, valley stays and all the miles in between.</p></div><div class="footer-column footer-services"><h3>All services</h3><div class="footer-service-links">' + serviceLinks.map(function (item) { return '<a href="' + pageDepth + 'pages/' + item[1] + '">' + item[0] + '</a>'; }).join("") + '</div></div><div class="footer-column"><h3>Say hello</h3><a data-wa="Hello Track Vista, I’d like to plan a Himachal trip." href="#">' + phoneDisplay + '</a><p class="contact-rule">WhatsApp Messages Only (No Calls)</p><a href="mailto:' + email + '">' + email + '</a><a href="' + instagram + '" target="_blank" rel="noopener noreferrer">Instagram · @track_vista ↗</a></div></div><div class="wrap footer-bottom"><span>© <span data-year></span> Track Vista · Himachal Pradesh</span><div class="footer-socials"><a href="' + instagram + '" target="_blank" rel="noopener noreferrer">◎ Instagram</a><a href="mailto:' + email + '">✉ Email</a></div></div></footer><a class="whatsapp-float" data-wa="Hello Track Vista, I’d like to plan a Himachal trip." href="#" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ' + phoneDisplay + ' — WhatsApp Messages Only (No Calls)"><span class="wa-tooltip">WhatsApp Message Only<br>' + phoneDisplay + '<br>WhatsApp Messages Only (No Calls)</span><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .7A15.2 15.2 0 0 0 3 23.8L1 31l7.4-1.9A15.3 15.3 0 1 0 16 .7Zm0 27.8a12.5 12.5 0 0 1-6.4-1.8l-.5-.3-4.4 1.2L6 23.3l-.3-.5a12.6 12.6 0 1 1 10.3 5.7Zm6.9-9.4c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2s-.9 1.2-1.1 1.4c-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.2-.4.4-.6.1-.2 0-.5 0-.7s-.8-2-1.1-2.7c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.3 2.6 4 6.3 5.5.9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5Z"/></svg></a>';
  }
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var message = link.getAttribute("data-wa") || "Hello Track Vista, I’d like to plan a Himachal trip.";
    link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  var menuButton = document.querySelector(".menu-toggle");
  var siteHeader = document.querySelector(".site-header");
  if (menuButton && siteHeader) {
    menuButton.addEventListener("click", function () {
      var isOpen = siteHeader.classList.toggle("menu-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuButton.textContent = isOpen ? "×" : "☰";
    });
    siteHeader.querySelectorAll(".nav-links > a, .dropdown-menu a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteHeader.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded