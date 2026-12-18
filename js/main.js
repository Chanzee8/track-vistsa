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
    ["Taxi", "taxi.html"], ["Bus", "bus.html"], ["Educational tour", "educational-tour.html"],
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
      var poster = String((index % photoCount) + 1).padStart(2, "0");
      return '<figure class="video-card"><video controls muted playsinline preload="none" poster="../assets/images/himachal/himachal-clip-' + number + '.jpg"><source src="../assets/videos/himachal/clip-' + number + '.mp4" type="video/mp4">Your browser does not support HTML video.</video><figcaption>Himachal Pradesh · Field clip ' + number + ' · audio removed</figcaption></figure>';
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
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      });
    });
  }
  if (siteHeader && !document.body.dataset.service) {
    window.addEventListener("scroll", function () {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 50);
    }, { passive: true });
  }

  var preloader = document.querySelector(".preloader");
  window.addEventListener("load", function () {
    if (preloader) window.setTimeout(function () { preloader.classList.add("is-hidden"); }, 350);
  });

  var inclusionTarget = document.getElementById("inclusions");
  if (inclusionTarget) inclusionTarget.innerHTML = renderInclusions();

  function renderInclusions() {
    return '<div class="inclusions-intro"><h3>What your trail-day rate includes</h3><p>Only applies to confirmed routes under 10 km round trip. Porter support is included only in the ₹5,000 option.</p></div><table class="comparison-table"><thead><tr><th>Covered item</th><th>₹3,500 · without porter</th><th>₹5,000 · with porter</th></tr></thead><tbody><tr><td>1 certified local trek guide</td><td class="included-cell" data-label="₹3,500 · without porter">Included</td><td class="included-cell" data-label="₹5,000 · with porter">Included</td></tr><tr><td>Complete camping gear: tent, sleeping bag, sleeping mat</td><td class="included-cell" data-label="₹3,500 · without porter">Included</td><td class="included-cell" data-label="₹5,000 · with porter">Included</td></tr><tr><td>2 meals per day: lunch & dinner</td><td class="included-cell" data-label="₹3,500 · without porter">Included</td><td class="included-cell" data-label="₹5,000 · with porter">Included</td></tr><tr><td>Stay strictly near the trail starting point (base camp) and on the trail</td><td class="included-cell" data-label="₹3,500 · without porter">Included</td><td class="included-cell" data-label="₹5,000 · with porter">Included</td></tr><tr><td>Personal porter assistance</td><td data-label="₹3,500 · without porter">Not included</td><td class="included-cell" data-label="₹5,000 · with porter">Included</td></tr><tr><td>All travel & transport to the trailhead; pickup/drop or transit</td><td class="excluded-cell" data-label="₹3,500 · without porter">Not covered</td><td class="excluded-cell" data-label="₹5,000 · with porter">Not covered</td></tr><tr><td>Transit accommodation before or after the trek</td><td class="excluded-cell" data-label="₹3,500 · without porter">Not covered</td><td class="excluded-cell" data-label="₹5,000 · with porter">Not covered</td></tr><tr><td>Breakfast, personal snacks, personal trekking gear/apparel</td><td class="excluded-cell" data-label="₹3,500 · without porter">Not covered</td><td class="excluded-cell" data-label="₹5,000 · with porter">Not covered</td></tr></tbody></table><p class="table-note">Routes 10–15 km round trip are quoted separately via WhatsApp. Confirm route distance, start point and itinerary before booking.</p>';
  }

  var serviceData = {
    honeymoon: {
      title: "Honeymoon journeys", phrase: "A little more <em>mountain time.</em>",
      description: "Thoughtful escapes for two through Shimla, Manali, Kullu and Dalhousie—shaped around your pace, not a pre-set checklist.",
      intro: "A good honeymoon leaves room for the unplanned: a longer breakfast, the scenic road, a quiet evening in. Tell us what matters to you and we’ll help connect the places.",
      image: "photo-1516483638261-f4dbaf036963", gallery: ["photo-1470770841072-f978cf4d019e","photo-1501785888041-af3ef285b470","photo-1445019980597-93fa8acb246c"], localGallery: [2,3,4],
      features: ["Shimla & Mashobra stays","Manali and Kullu valley days","Dalhousie slow travel","Private taxi options","Flexible trip length","Custom WhatsApp itinerary"],
      details: [["Where you could wander","Shimla and Mashobra for pine-scented walks; Manali and Kullu for riverside days; Dalhousie for a slower hill-station rhythm."],["A pace made for two","Build in free time, scenic stops and the kind of stay you prefer. Dates, availability and travel costs are confirmed directly."],["Planning note","Package inclusions and accommodation availability vary. Ask for a written itinerary and quote before confirming."]],
      action: "Plan a honeymoon trip across Shimla, Manali, Kullu or Dalhousie"
    },
    "solo-travel": {
      title: "Solo travel", phrase: "Go your own way.<br><em>Never feel alone.</em>",
      description: "Budget-aware solo departures and community-minded mountain days around Kasol, Kalga, Tosh and Bir Billing.",
      intro: "Solo doesn’t have to mean figuring out every valley alone. Explore a shared trail or plan a quieter independent stay, with details confirmed before you travel.",
      image: "photo-1551632811-561732d1e306", gallery: ["photo-1464278533981-50106e6176b1","photo-1472396961693-142e6e269027","photo-1501785888041-af3ef285b470"], localGallery: [15,20,21],
      features: ["Kasol & Parvati Valley","Tosh and Kalga village days","Bir Billing stays and activities","Community trek inquiries","Flexible solo itineraries","WhatsApp trip coordination"],
      details: [["Find your people—or your quiet","Ask about planned departures, group size, meeting points and what is included before you reserve."],["Solo-ready planning","We can help connect stays, travel and short local routes. Transport and lodging costs are discussed separately from trail rates."],["Good to know","Departure dates, group availability and prices are confirmed on inquiry; this page does not promise a scheduled trip."]],
      action: "Ask about a solo trip or community trek in Kasol, Kalga, Tosh or Bir Billing"
    },
    trekking: {
      title: "Trekking in Himachal", phrase: "Take the long way<br><em>to the good view.</em>",
      description: "Local-led trail days with clear route scope, included gear and honest pricing—before you lace up.",
      intro: "A trail plan starts with the actual route. Below, short round-trip variants are labeled separately from longer summit or lake itineraries. Confirm the start point, distance and conditions with us before booking.",
      image: "photo-1464822759023-fed622ff2c3b", gallery: ["photo-1551632811-561732d1e306","photo-1519681393784-d120267933ba","photo-1464278533981-50106e6176b1"], localGallery: [12,14,15],
      features: ["Short routes under 10 km round trip: ₹3,500 without porter or ₹5,000 with porter per person per day","10–15 km round-trip routes: custom WhatsApp quote","Certified local trek guide","Camping gear and lunch & dinner","Base-camp and on-trail stay only","Travel to trailhead and transit stay excluded"],
      details: [["Before the trail","Confirm your chosen route variant, round-trip distance, start point, days, group size and seasonal conditions with Track Vista."],["What the rate covers","For eligible routes under 10 km: one certified local guide, tent, sleeping bag, sleeping mat, lunch and dinner, and stay only near the starting point and on the trail. Personal porter support is only in the ₹5,000 option."],["Not included","All travel and transport to/from the trail start, pickup/drop or transit, accommodation while traveling before or after the trek, breakfast, personal snacks and your personal trekking apparel/gear."]],
      action: "Ask about a Himachal trek and confirm route distance",
      directory: true, pricing: true
    },
    hiking: {
      title: "Hiking in Himachal", phrase: "Step outside.<br><em>See a little further.</em>",
      description: "Short mountain walks and day routes, planned around the actual trail—not a stock distance claim.",
      intro: "From forest paths near Shimla to shorter approaches in Parvati and Pabbar valleys, choose a walk that fits the day. The longer summit and lake routes need their own itinerary.",
      image: "photo-1473448912268-2022ce9509d8", gallery: ["photo-1472396961693-142e6e269027","photo-1501785888041-af3ef285b470","photo-1464278533981-50106e6176b1"], localGallery: [5,29,30],
      features: ["Under 10 km round trip: ₹3,500 without porter or ₹5,000 with porter per person per day","10–15 km round trip: custom quote","Local guide and complete camping gear","Two meals: lunch and dinner","Base-camp / on-trail stay only","Transport and transit stay excluded"],
      details: [["A walk that fits","Tell us your available time, fitness level, group and preferred starting area so we can suggest a suitable route."],["Included for eligible under-10-km trails","One certified local guide, complete camping gear, lunch and dinner, and stay only near the trail start and on the trail. Porter assistance is only part of the ₹5,000 option."],["Not in the trail rate","Travel to/from the trailhead, pickup/drop and other transit, hotels while traveling before or after the trek, breakfast, snacks and personal trekking clothing/gear."]],
      action: "Ask about a short Himachal hike and confirm the route",
      directory: true, pricing: true
    },
    stay: {
      title: "Stay in Himachal",
      phrase: "Stay close<br><em>to what brought you.</em>',
      description: "Explore riverside camps, wooden cottages, homestays and trailhead base-camp options across Himachal.",
      intro: "A good base changes the whole trip. Tell us which valley you’re exploring and what kind of stay you’re after; we’ll check options and availability directly.",
      image: "photo-1445019980597-93fa8acb246c", gallery: ["photo-1449158743715-0a90ebb6d2d8","photo-1505693416388-ac5ce068fe85","photo-1470770841072-f978cf4d019e"], localGallery: [2,10,34],
      features: ["Riverside camps","Wooden cottages","Local homestays","Trailhead base camps","Group and couple inquiries","Availability by date"],
      details: [["Choose a setting","Ask about riverside stays, cottages, homestays or a base close to your trail start."],["Check the specifics","Rates, room type, facilities, meals, access and availability vary by property and date; confirm directly before booking."],["For trek bookings","Trek package overnight stays are only near the trail starting point and on the trail. Travel transit stays are not included."]],
      action: "Ask about riverside camps, cottages, homestays or trailhead stays"
    },
    taxi: {
      title: "Taxi in Himachal", phrase: "The view changes<br><em>around every bend.</em>",
      description: "Ask about sedan, Innova Crysta and Tempo Traveller options for getting around the hills and reaching trailheads.",
      intro: "Mountain transport is a separate part of the trip. Share your route and group size so we can discuss a suitable vehicle and a clear quote.",
      image: "photo-1519681393784-d120267933ba", gallery: ["photo-1500530855697-b586d89ba3ee","photo-1464822759023-fed622ff2c3b","photo-1470770841072-f978cf4d019e"], localGallery: [24,31,39],
      features: ["Sedan inquiries","Innova Crysta inquiries","Tempo Traveller inquiries","Trailhead transport planning","Route and group-size quote","Travel costs billed separately from trek"],
      details: [["Vehicle options","Share passenger count, luggage, dates, pickup/drop points and the route. Vehicle suitability and availability are confirmed on inquiry."],["A clear transport quote","Ask what is covered, including route, waiting time, parking or other applicable charges, before confirming."],["Trek rate reminder","All travel and transport to/from trail starts is excluded from the ₹3,500 and ₹5,000 per person per day trek rates."]],
      action: "Get a WhatsApp quote for a Himachal taxi"
    },
    bus: {
      title: "Bus connections", phrase: "Take the road<br><em>that gets you there.</em>",
      description: "Plan Volvo and other bus connections as a separate part of your Himachal journey.",
      intro: "A trip can start long before the trailhead. Ask us about route options and how bus travel fits with your dates, valley and onward plans.",
      image: "photo-1500530855697-b586d89ba3ee", gallery: ["photo-1519681393784-d120267933ba","photo-1464822759023-fed622ff2c3b","photo-1501785888041-af3ef285b470"], localGallery: [24,31,39],
      features: ["Volvo booking inquiries","Intercity bus route planning","Onward connection planning","Date and seat availability checks","Quote before confirmation","Separate from trek-day rate"],
      details: [["Plan your connection","Send your travel date, starting city, destination and passenger count. Current schedules and availability must be confirmed before booking."],["Keep the legs connected","Ask how to coordinate your bus arrival with a separate local taxi or trailhead transfer."],["Trek rate reminder","Transit travel and any hotel stay before or after a trek are not included in the trail-day rate."]],
      action: "Ask about Volvo or bus connections for Himachal"
    },
    "educational-tour": {
      title: "Educational tours", phrase: "Let the mountains<br><em>teach the lesson.</em>",
      description: "Student group expeditions centered on Himalayan ecology, local culture and thoughtful outdoor safety.",
      intro: "Take learning into the landscape. Share your group size, age range and learning goals so we can discuss a suitable valley visit or guided outdoor program.",
      image: "photo-1473448912268-2022ce9509d8", gallery: ["photo-1472396961693-142e6e269027","photo-1464278533981-50106e6176b1","photo-1501785888041-af3ef285b470"], localGallery: [8,29,30],
      features: ["Himalayan ecology themes","Local culture and place","Student group planning","Route and duration discussion","Safety briefing coordination","Custom group quote"],
      details: [["Start with the learning goals","Tell us the age range, group size, dates, desired subjects and any accessibility needs."],["Shape a suitable itinerary","Route, transport, accommodation, meals and supervision requirements are planned and quoted separately."],["Safety comes first","Final routes depend on current conditions, group ability and suitable adult supervision. Confirm responsibilities and emergency arrangements before the trip."]],
      action: "Inquire about an educational group tour in Himachal"
    },
    "pilgrim-tour": {
      title: "Pilgrim journeys", phrase: "Follow the path<br><em>that matters to you.</em>",
      description: "Plan spiritual journeys to Churdhar, Manimahesh, Shrikhand Mahadev, Jawalamukhi, Chamunda Devi and Manikaran Sahib.",
      intro: "Some journeys ask for more planning than others. Tell us your dates and destination, and we’ll discuss the route, travel legs and current conditions with care.",
      image: "photo-1501785888041-af3ef285b470", gallery: ["photo-1464822759023-fed622ff2c3b","photo-1470770841072-f978cf4d019e","photo-1519681393784-d120267933ba"], localGallery: [1,17,23],
      features: ["Churdhar","Manimahesh","Shrikhand Mahadev","Jawalamukhi & Chamunda Devi","Manikaran Sahib","Route and transport inquiry"],
      details: [["Destinations","Ask about journeys to Churdhar, Manimahesh, Shrikhand Mahadev, Jawalamukhi, Chamunda Devi or Manikaran Sahib."],["Season and access matter","Routes, openings, weather and access arrangements can change. Confirm current conditions and any required permissions before departure."],["Longer trek routes","Pilgrim treks may exceed 15 km round trip and are not covered by short-route rates. Request a custom itinerary and quote."]],
      action: "Ask about a Himachal pilgrim journey"
    },
    "live-tour": {
      title: "Live tours and events", phrase: "The mountains,<br><em>as they are today.</em>",
      description: "Ask about seasonal weather and snow conditions, discover current mountain events, preview a route virtually, or customize a trip with us live on WhatsApp.",
      intro: "Mountain conditions and event schedules change. Message us for a fresh conversation about the season, a route preview, current live events and what might fit your travel window.",
      image: "photo-1470770841072-f978cf4d019e", gallery: ["photo-1464822759023-fed622ff2c3b","photo-1501785888041-af3ef285b470","photo-1551632811-561732d1e306"], localGallery: [12,22,33],
      features: ["Seasonal weather discussion","Snow and access inquiries","Live tour and route planning","Current live event listings","Kalga New Year Party · 30 Dec – 1 Jan","WhatsApp-first planning"],
      details: [["Ask for current context","Share your valley, dates and route. We can discuss what to check, but conditions should always be reconfirmed close to departure."],["Explore live events","Ask about current events, including the Kalga New Year Party from 30 Dec to 1 Jan, availability, passes, stay options and inclusions."],["Preview before you go","Ask about photos, route details or a planning call over WhatsApp. No live camera feed or real-time sensor data is promised."],["Make a plan together","Share the group, dates and what you want to experience; itinerary and availability are confirmed directly."]],
      action: "Ask about live tours, live events or the Kalga New Year Party",
      videoGallery: true
    }
  };
  var servicePlans = {
    honeymoon: {
      options: [["Shimla & Mashobra", "Pine-country walks, a relaxed stay and time to explore the hills."], ["Manali & Kullu", "A valley-focused escape with room for scenic stops and unplanned time."], ["Dalhousie slow stay", "A quieter hill-station itinerary shaped around your dates and preferred pace."]],
      itinerary: [["Arrive & settle in", "Meet your confirmed transfer, check in to the agreed stay and keep the first evening open."], ["Explore together", "Choose a local outing or scenic drive, with time left for a meal and a slower afternoon."], ["Depart or extend", "Confirm your onward transport or add another valley night to the final written plan."]]
    },
    "solo-travel": {
      options: [["Kasol & Parvati Valley", "Ask about a flexible valley stay, local walks and current community departures."], ["Tosh & Kalga", "Village time and a short route, matched to your dates and preferred pace."], ["Bir Billing", "Plan a stay and ask about available local activities and onward travel."]],
      itinerary: [["Meet & orient", "Confirm your arrival point, stay and local contacts before setting out."], ["Choose your day", "Join a confirmed group departure or take a separately agreed local walk."], ["Connect onward", "Review the next transport leg and any extra night before you leave."]]
    },
    trekking: {
      options: [["Under 10 km round trip", "₹3,500 per person per day without porter or ₹5,000 with porter, for a confirmed eligible route."], ["10–15 km round trip", "Custom WhatsApp quote after confirming the route, start point and itinerary."], ["Longer summit or lake trek", "Separate custom itinerary and quote; short-route rates do not apply."]],
      itinerary: [["Confirm the route", "Agree the trailhead, round-trip distance, turnaround, conditions and trip length."], ["Trek with your guide", "Follow the agreed route and meal plan; overnight stay is only at the base camp and on the trail where applicable."], ["Return & onward travel", "Finish at the confirmed endpoint. Travel and transit stays are separate from the trek rate."]]
    },
    hiking: {
      options: [["Short route · under 10 km", "₹3,500 per person per day without porter or ₹5,000 with porter, after the route is confirmed."], ["Route · 10–15 km", "Request a custom quote for the specific trail and day plan."], ["Longer walk or summit", "Ask for a separate itinerary and quote; the short route is not the full summit journey."]],
      itinerary: [["Pick a suitable walk", "Share your preferred area, available time, fitness level and group size."], ["Walk the agreed route", "Meet the guide at the confirmed start, follow the planned turnaround and meal break."], ["Return to the start", "Close the day on the agreed path; transport and any transit stay are arranged separately."]]
    },
    stay: {
      options: [["Riverside camp", "Ask about camp style, facilities, meals, access and availability for your dates."], ["Wooden cottage or homestay", "Compare the confirmed room type, amenities and location before choosing."], ["Trailhead base camp", "Check proximity to the trail start and confirm what is included in writing."]],
      itinerary: [["Share your valley & dates", "Tell us the area, arrival and departure dates, group size and preferred stay style."], ["Review available options", "Confirm property, room, facilities, meals, access and full price before reserving."], ["Plan the connection", "Arrange any transport separately and confirm check-in details with the property."]]
    },
    taxi: {
      options: [["Sedan", "Ask whether a sedan suits your passenger count, luggage and confirmed route."], ["Innova Crysta", "Request availability and a route-based quote for your group and dates."], ["Tempo Traveller", "Share group size and luggage so the right vehicle can be confirmed."]],
      itinerary: [["Send the journey details", "Provide pickup, drop, dates, passenger count, luggage and any stops."], ["Confirm the vehicle & quote", "Review route, availability, waiting time and applicable charges before booking."], ["Coordinate pickup", "Confirm the meeting point and driver details directly before travel."]]
    },
    bus: {
      options: [["Volvo connection", "Ask about current intercity options for your start city and destination."], ["Bus route planning", "Share the travel date and preferred arrival window to discuss suitable connections."], ["Onward local transfer", "Plan a separate taxi leg between your bus stop, stay or trailhead."]],
      itinerary: [["Share the route", "Provide origin, destination, date and passenger count."], ["Check current availability", "Confirm schedule, seat availability, fare and booking terms before paying."], ["Plan onward travel", "Coordinate arrival time with separately confirmed local transport or accommodation."]]
    },
    "educational-tour": {
      options: [["Ecology field day", "Build a route around local habitats, season and the group's learning goals."], ["Culture & place visit", "Discuss a respectful local-culture program with the host community and group."], ["Multi-day student expedition", "Request a custom plan covering supervision, safety, transport and accommodation."]],
      itinerary: [["Set learning goals", "Share age range, group size, curriculum focus, dates and accessibility needs."], ["Review the field plan", "Confirm local activities, route, supervision and emergency arrangements with the organizers."], ["Travel & debrief", "Use the agreed return plan and allow time for a guided reflection or learning wrap-up."]]
    },
    "pilgrim-tour": {
      options: [["Temple circuit", "Ask about Jawalamukhi, Chamunda Devi and Manikaran Sahib route combinations."], ["Churdhar journey", "Request a route and season-specific plan; summit trekking is a separate longer itinerary."], ["Manimahesh or Shrikhand Mahadev", "Plan around current access, conditions, permissions and the longer trek requirements."]],
      itinerary: [["Check season & access", "Confirm opening status, route conditions, permits and physical requirements for your destination."], ["Travel to the confirmed start", "Agree transport, accommodation and any local support as separate quoted items."], ["Complete the pilgrimage", "Follow the current local guidance and confirmed return plan; longer treks use a custom itinerary."]]
    },
    "live-tour": {
      options: [
        ["Season check-in", "Ask for a current planning conversation about your valley, dates and route."],
        ["Live event calendar", "Ask about current events, including the Kalga New Year Party from 30 Dec to 1 Jan."],
        ["Custom live planning", "Share your group and travel window to shape a tour, event stay or booking inquiry together."]
      ],
      itinerary: [
        ["Send your dates & area", "Share the valley, route idea, event interest and when you expect to travel."],
        ["Review current context", "Discuss seasonal considerations, event availability and what to reconfirm close to departure."],
        ["Build the inquiry", "Agree a suitable tour or event outline and send your specific booking request by WhatsApp or email."]
      ]
    }
  };
  var trailData = [
    ["Hatu Peak", "Narkanda", "Under 10 km · short return", "Short Narkanda-side route; summit may be longer.", "under-ten", "Meet at the confirmed start, walk the agreed forest route with your guide, pause for lunch, then return. Confirm whether the summit fits the distance."],
    ["Shali Tibba", "Mashobra / Shimla", "10–15 km · route dependent", "Confirm the start point and selected round-trip route.", "custom-quote", "Meet at the quoted trailhead, follow the confirmed ridge route with a local guide, take a meal break, and return on the agreed path."],
    ["Triund approach", "McLeod Ganj / Dharamshala", "Under 10 km · short return", "Short out-and-back only; full summit itinerary is longer.", "under-ten", "Start from the confirmed approach, hike to the agreed lower turnaround, pause for lunch, and retrace the route; not the full Triund summit itinerary."],
    ["Kheerganga lower route", "Parvati Valley", "10–15 km · short return", "Lower-valley turnaround only; not the full Kheerganga itinerary.", "custom-quote", "Meet at the agreed lower-valley start, walk to the confirmed turnaround with your guide, take a meal break, and return to the start."],
    ["Tosh / Kalga", "Parvati Valley", "Under 10 km · village walk", "A village-to-village route; confirm the exact start and loop.", "under-ten", "Choose a start village, follow the agreed village and forest path with a local guide, stop for lunch, then return or finish at the arranged endpoint."],
    ["Churdhar foothills", "Sirmaur / Shimla", "10–15 km · lower route", "Short foothill route only; Churdhar summit is a separate trek.", "custom-quote", "Meet near the confirmed foothill trailhead, walk the selected lower forest route, pause for lunch, and return before the summit trail."],
    ["Chandernahan approach", "Rohru / Pabbar Valley", "10–15 km · valley route", "Short approach only; the lake itinerary is longer.", "custom-quote", "Start at the selected Pabbar Valley trailhead, follow a confirmed lower approach to the agreed turnaround, break for lunch, and return; not the lake itinerary."],
    ["Custom trail", "Prashar · Bijli Mahadev · Serolsar", "Distance confirmed on inquiry", "Short-route options vary by trailhead and chosen return point.", "custom-quote", "Agree the route, trailhead and turnaround with Track Vista; walk with the guide, take the meal break, and return on the confirmed path."]
  ];
  renderServicePage();
  setupReveals();
  setupCounters();
  setupTilt();
  setupHeroParallax();

  function renderServicePage() {
    var key = document.body.dataset.service;
    var serviceKey = key === "live-event" || key === "liveEvent" || key === "live-tour" || key === "liveTour" ? "live-tour" : key;
    var root = document.getElementById("service-content");
    var data = serviceData[serviceKey];
    if (!root || !data) return;
    var imgUrl = function (id, width) { return "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=85"; };
    var detailPage = '<section class="detail-hero"><div class="detail-hero-image" style="background-image:linear-gradient(90deg,#091c1320,#091c1300),url(\'' + imgUrl(data.image, 2000) + '\')"></div><div class="detail-hero-content"><p class="eyebrow">Track Vista · Himachal Pradesh</p><h1>' + data.phrase + '</h1><p>' + data.description + '</p><a class="button button-amber" data-wa="' + escapeAttr(data.action) + '" href="#">Inquire on WhatsApp <span>↗</span></a> <a class="text-link text-link-light" href="#booking">Use the booking form ↓</a></div></section>' +
      '<section class="detail-body"><div class="wrap"><div class="detail-intro"><h2>' + data.title + '<br><em>starts with a conversation.</em></h2><div class="detail-intro-copy"><p>' + data.intro + '</p><p>WhatsApp: ' + phoneDisplay + ' — WhatsApp Messages Only (No Calls). Or write to <a href="mailto:' + email + '">' + email + '</a>.</p></div></div>' +
      '<div class="detail-gallery">' + data.gallery.map(function (image, i) { var localIndex = data.localGallery && data.localGallery[i]; var source = localIndex ? "../assets/images/himachal/himachal-" + String(localIndex).padStart(2, "0") + ".jpg" : imgUrl(image, 1000); return '<img loading="lazy" src="' + source + '" alt="Track Vista photo from Himachal Pradesh, image ' + (i + 1) + '">'; }).join("") + '</div>';
    if (data.directory) detailPage += renderTrailDirectory();
    if (data.videoGallery) detailPage += renderVideoGallery();
    if (data.pricing) detailPage += '<section class="service-pricing" id="pricing"><div class="detail-section-title"><div><p class="eyebrow">Trail day rates</p><h2>Price the route <em>honestly.</em></h2></div><p class="disclaimer-note">Prices apply only to confirmed trails under 10 km round trip. 10–15 km routes receive a custom WhatsApp quote.</p></div>' + renderPriceCards() + renderInclusions() + '</section><section class="estimator-section service-estimator" id="estimator"><div class="wrap estimator-layout"><div class="estimator-copy"><p class="eyebrow">Plan the essentials</p><h2>Estimate a trail<br><em>day.</em></h2><p>Choose the confirmed route option to see the per-day estimate.</p></div><div id="price-estimator" class="estimator-card glass-panel"></div></div></section>';
    detailPage += '<section class="service-highlights"><div class="detail-section-title"><div><h2>Service <em>highlights.</em></h2></div></div><ul>' + data.features.map(function (feature) { return '<li>' + feature + '</li>'; }).join("") + '</ul></section>';
    detailPage += '<section class="service-plan-section"><div class="detail-section-title"><div><h2>Options & a <em>sample plan.</em></h2></div><p>Illustrative only. Dates, availability, duration, inclusions and pricing are confirmed in your written quote.</p></div><div class="service-plan-grid"><div><h3>Ways to shape your trip</h3><ul class="service-option-list">' + servicePlans[serviceKey].options.map(function (option) { return '<li><strong>' + option[0] + '</strong><span>' + option[1] + '</span></li>'; }).join("") + '</ul></div><div><h3>Sample itinerary</h3><ol class="service-itinerary-list">' + servicePlans[serviceKey].itinerary.map(function (step) { return '<li><strong>' + step[0] + '</strong><span>' + step[1] + '</span></li>'; }).join("") + '</ol></div></div></section>';
    detailPage += '<div class="detail-accordions"><div class="detail-section-title detail-section-wide"><div><p class="eyebrow">The useful details</p><h2>A good plan starts with<br><em>a conversation.</em></h2></div></div>' + data.details.map(function (item) { return '<details><summary>' + item[0] + '</summary><p>' + item[1] + '</p></details>'; }).join("") + '</div><div class="detail-contact" id="booking"><div><p class="eyebrow">Start the conversation</p><h2>Tell us what<br><em>you have in mind.</em></h2><p>Send your trip details directly to Track Vista by WhatsApp or email.</p><p class="contact-rule">' + phoneDisplay + ' · WhatsApp Messages Only (No Calls)</p><p><a href="mailto:' + email + '">' + email + '</a></p></div><form class="booking-form" data-booking-form><div class="field"><label for="guest-name">Your name</label><input id="guest-name" name="name" autocomplete="name" required></div><div class="field"><label for="guest-count">Travelers</label><input id="guest-count" name="travelers" type="number" min="1" value="2" required></div><div class="field"><label for="trip-date">Preferred date</label><input id="trip-date" name="date" type="date"></div><div class="field"><label for="guest-email">Email (optional)</label><input id="guest-email" name="email" type="email" autocomplete="email"></div><div class="field field-full"><label for="trip-notes">What should we know?</label><textarea id="trip-notes" name="notes" placeholder="Your route, dates, questions or trip idea"></textarea></div><button class="button button-amber field-full" type="submit">Continue on WhatsApp <span>↗</span></button><a class="button button-outline field-full" data-booking-email href="mailto:' + email + '?subject=' + encodeURIComponent("Track Vista inquiry: " + data.title) + '">Send inquiry by email</a><p class="contact-rule field-full">WhatsApp Messages Only (No Calls)</p></form></div></div></section>';
    root.innerHTML = detailPage;
    if (!data.pricing) {
      var contactTerms = document.createElement("section");
      contactTerms.className = "service-terms";
      contactTerms.innerHTML = '<div class="detail-section-title"><div><p class="eyebrow">Clear before you confirm</p><h2>Inclusions & <em>exclusions.</em></h2></div><p>We confirm the details for your service and dates in the quote—no generic package assumptions.</p></div><div class="terms-grid"><article><h3>Included when confirmed</h3><ul><li>The service and itinerary explicitly listed in your written quote</li><li>Any vehicle, stay or activity specifically confirmed for your dates</li><li>Details agreed with Track Vista before booking</li></ul></article><article><h3>Not assumed included</h3><ul><li>Extras, transfers or accommodation not listed in the confirmed quote</li><li>Availability or charges not confirmed for your dates</li><li>For trek-day rates specifically: all travel/transport, transit stays, breakfast, personal snacks and personal gear are excluded</li></ul></article></div>';
      var introBlock = root.querySelector(".detail-gallery");
      if (introBlock) introBlock.insertAdjacentElement("afterend", contactTerms);
    }
    root.querySelectorAll("[data-wa]").forEach(function (link) {
      var message = link.getAttribute("data-wa");
      link.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
    root.querySelectorAll("[data-booking-form]").forEach(function (form) {
      function getBookingMessage() {
        var values = new FormData(form);
        return data.action + "\nName: " + values.get("name") + "\nTravelers: " + values.get("travelers") + "\nPreferred date: " + (values.get("date") || "Not set") + "\nEmail: " + (values.get("email") || "Not provided") + "\nDetails: " + (values.get("notes") || "Please share options.");
      }
      function updateEmailLink() {
        var link = form.querySelector("[data-booking-email]");
        link.href = "mailto:" + email + "?subject=" + encodeURIComponent("Track Vista inquiry: " + data.title) + "&body=" + encodeURIComponent(getBookingMessage());
      }
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(getBookingMessage()), "_blank", "noopener,noreferrer");
      });
      form.addEventListener("input", updateEmailLink);
      form.addEventListener("change", updateEmailLink);
      form.querySelector("[data-booking-email]").addEventListener("click", function (event) {
        if (!form.reportValidity()) event.preventDefault();
      });
      updateEmailLink();
    });
    if (window.initTrailEstimator) window.initTrailEstimator();
  }
  function renderTrailDirectory() {
    return '<section class="service-trails" id="trails"><div class="detail-section-title"><div><p class="eyebrow">Short route directory</p><h2>Know what the <em>distance means.</em></h2></div><p>Round-trip short variants only. Longer summit and lake itineraries are not implied.</p></div><div class="service-trail-list">' + trailData.map(function (trail) { return '<article class="service-trail-row"><div><h3>' + trail[0] + ' <span class="trail-region">· ' + trail[1] + '</span></h3><p>' + trail[3] + '</p><details class="directory-itinerary"><summary>Day 1 itinerary</summary><p>' + trail[5] + '</p></details></div><span class="distance-pill ' + trail[4] + '">' + trail[2] + '</span></article>'; }).join("") + '</div><p class="disclaimer-note">Route variants, distances and start points must be confirmed with Track Vista before booking. The complete Triund, Kheerganga, Churdhar summit and Chandernahan lake itineraries can exceed 15 km round trip.</p></section>';
  }
  function renderPriceCards() {
    return '<div class="price-grid"><article class="price-card"><span class="price-label">Under 10 km round trip</span><h3>Without porter</h3><p class="price"><strong>₹3,500</strong><span>/ person / day</span></p><p>Guide, camping gear, lunch & dinner, and base/on-trail stay.</p><a class="button button-outline" data-wa="Ask about ₹3,500 per person per day without porter for an under-10-km round-trip route" href="#">Ask about this rate ↗</a></article><article class="price-card price-card-featured"><span class="price-label">Under 10 km round trip</span><h3>With porter</h3><p class="price"><strong>₹5,000</strong><span>/ person / day</span></p><p>Includes personal porter assistance and the same trail essentials.</p><a class="button button-light" data-wa="Ask about ₹5,000 per person per day with porter for an under-10-km round-trip route" href="#">Ask about this rate ↗</a></article><article class="price-card price-card-quote"><span class="price-label">10–15 km round trip</span><h3>Custom route quote</h3><p class="price price-quote"><strong>Let’s map it.</strong></p><p>Route and itinerary are confirmed on WhatsApp.</p><a class="button button-outline" data-wa="Get a custom WhatsApp quote for a 10–15 km round-trip route" href="#">Get custom quote ↗</a></article></div>';
  }
  function setupReveals() {
    var elements = document.querySelectorAll(".reveal:not(.is-revealed)");
    if (!elements.length) return;
    if (window.gsap && window.ScrollTrigger && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      elements.forEach(function (element) {
        window.gsap.fromTo(element, { y: 25, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: .75, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });
    } else if ("IntersectionObserver" in window) {
      document.body.classList.add("js-motion");
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: .12 });
      elements.forEach(function (element) { observer.observe(element); });
    }
  }
  function setupTilt() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer:fine)").matches) return;
    document.querySelectorAll(".trail-card, .service-card").forEach(function (card) {
      card.addEventListener("mousemove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - .5;
        var y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = "perspective(900px) rotateY(" + (x * 2.2) + "deg) rotateX(" + (-y * 2.2) + "deg)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }
  function setupCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var element = entry.target;
        var target = Number(element.dataset.count);
        var suffix = element.dataset.suffix || "";
        var start = performance.now();
        function tick(now) {
          var progress = Math.min((now - start) / 1100, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = Math.round(target * eased) + suffix;
          if (progress < 1) window.requestAnimationFrame(tick);
        }
        window.requestAnimationFrame(tick);
        observer.unobserve(element);
      });
    }, { threshold: .6 });
    counters.forEach(function (counter) { observer.observe(counter); });
  }
  function setupHeroParallax() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var hero = document.querySelector(".hero-home");
    if (!hero) return;
    var image = hero.querySelector(".hero-photo");
    var back = hero.querySelector(".hero-ridge-back");
    var front = hero.querySelector(".hero-ridge-front");
    var copy = hero.querySelector(".hero-copy");
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.to(image, { yPercent: 14, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      window.gsap.to(back, { yPercent: 38, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      window.gsap.to(front, { yPercent: 70, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      window.gsap.to(copy, { yPercent: -14, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    } else {
      window.addEventListener("scroll", function () {
        var progress = Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1);
        image.style.transform = "scale(1.05) translateY(" + (progress * 24) + "px)";
        back.style.transform = "translateY(" + (progress * 30) + "px)";
        front.style.transform = "translateY(" + (progress * 52) + "px)";
      }, { passive: true });
    }
  }
  function escapeAttr(value) { return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  document.addEventListener("click", function (event) {
    var summary = event.target.closest(".nav-dropdown summary");
    if (!summary) return;
    var details = summary.parentElement;
    document.querySelectorAll(".nav-dropdown[open]").forEach(function (open) { if (open !== details) open.removeAttribute("open"); });
  });
  window.trackVista = { phone: phone, phoneDisplay: phoneDisplay, email: email };
}());
