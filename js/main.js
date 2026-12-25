(function () {
    "use strict";

    var phone = "918988928171";
    var inPages = window.location.pathname.indexOf("/pages/") !== -1;
    var rootPrefix = inPages ? "../" : "";
    var pagesPrefix = inPages ? "" : "pages/";

    window.trackVista = { phone: phone };

    function hidePreloader() {
        var preloader = document.querySelector(".preloader");
        if (!preloader) return;
        preloader.classList.add("is-done");
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        preloader.style.pointerEvents = "none";
    }

    var serviceLinks = [
        ["Trekking", "trekking.html"],
        ["Hiking", "hiking.html"],
        ["Stays", "stay.html"],
        ["Taxi", "taxi.html"],
        ["Bus", "bus.html"],
        ["Solo Travel", "solo-travel.html"],
        ["Honeymoon", "honeymoon.html"],
        ["Pilgrim Tour", "pilgrim-tour.html"],
        ["Educational Tour", "educational-tour.html"],
        ["Live Tour and Event", "live-tour.html"],
        ["Gallery", "gallery.html"],
    ];

    var servicePages = {
        trekking: {
            eyebrow: "Guided trails · Himachal Pradesh",
            title: "Trekking in Himachal",
            description: "Explore local-led mountain routes with clear inclusions, route-specific pricing, and a plan confirmed with your guide.",
            image: "assets/images/himachal/himachal-pics%20(2).jpg",
            highlights: [
                ["Short trail days", "Choose a confirmed route and turnaround suited to your group and the day."],
                ["Local mountain guides", "Walk with a certified local guide who can adapt to trail and weather conditions."],
                ["Clear trail pricing", "Under-10-km routes start at ₹3,500 per person per day; longer routes need a custom quote."],
            ],
        },
        hiking: {
            eyebrow: "A day on the trail",
            title: "Hiking in Himachal",
            description: "Find a manageable day hike with a local guide, a confirmed route, and time to enjoy the mountain scenery.",
            image: "assets/images/himachal/himachal-pics%20(7).jpg",
            highlights: [
                ["Choose your pace", "Discuss distance, difficulty, and turnaround before setting out."],
                ["Local route support", "Get guidance on trail conditions, timing, and what to carry."],
                ["Plan the details", "Ask about transport, meals, and a route that fits your group."],
            ],
        },
        stay: {
            eyebrow: "Make the valley your base",
            title: "Stays in Himachal",
            description: "Ask about homestays, cottages, camps, and practical places to stay near the valleys and trails you want to explore.",
            image: "assets/images/himachal/Manali.jpg",
            highlights: [
                ["Mountain homestays", "Find a comfortable local base for a slower visit."],
                ["Cottages and camps", "Ask about seasonal options and the facilities available."],
                ["Stay near your plans", "Coordinate your stay with nearby trailheads and transport."],
            ],
        },
        taxi: {
            eyebrow: "The road into the mountains",
            title: "Taxi in Himachal",
            description: "Coordinate private road transport to Himachal valleys, trailheads, and stays with a vehicle suited to your group.",
            image: "assets/images/transport/Transport%20(1).jpg",
            highlights: [
                ["Choose a vehicle", "Ask about sedan, Innova Crysta, or Tempo Traveller options."],
                ["Plan your route", "Share pickup, destination, and travel dates for a tailored inquiry."],
                ["Connect the journey", "Coordinate road transfers with your stay or trail plans."],
            ],
        },
        bus: {
            eyebrow: "Plan the longer connection",
            title: "Bus connections in Himachal",
            description: "Get help thinking through intercity and Volvo bus connections as part of your Himachal journey.",
            image: "assets/images/transport/Transport%20(2).jpg",
            highlights: [
                ["Intercity connections", "Discuss bus routes between your arrival point and the mountains."],
                ["Last-mile planning", "Coordinate onward travel to your stay or trailhead."],
                ["Travel-date details", "Share your dates and group size to plan the connection."],
            ],
        },
        "solo-travel": {
            eyebrow: "Travel at your own pace",
            title: "Solo travel in Himachal",
            description: "Shape a solo trip around your interests, budget, and pace, with local help for stays, routes, and connections.",
            image: "assets/images/himachal/himachal-pics%20(8).jpg",
            highlights: [
                ["Flexible trip ideas", "Build an itinerary around the valleys and experiences that interest you."],
                ["Local support", "Ask about practical stays, trail options, and getting around."],
                ["Community experiences", "Find opportunities to meet fellow travelers while keeping your own pace."],
            ],
        },
        honeymoon: {
            eyebrow: "A slower kind of getaway",
            title: "Honeymoon in Himachal",
            description: "Plan a thoughtful mountain escape with time for scenic drives, comfortable stays, and the places you want to discover together.",
            image: "assets/images/Honeymoon.jpg",
            highlights: [
                ["Choose your setting", "Explore ideas around Shimla, Manali, Kullu, or Dalhousie."],
                ["Stay and travel", "Coordinate accommodation and transport around your dates."],
                ["Make it personal", "Share your pace and preferences for a trip shaped around you."],
            ],
        },
        "pilgrim-tour": {
            eyebrow: "Journeys with meaning",
            title: "Pilgrim tours in Himachal",
            description: "Plan a spiritual journey with route, travel, and timing details discussed before you set out.",
            image: "assets/images/himachal/Manimahesh.jpg",
            highlights: [
                ["Talk through the route", "Ask about destinations including Churdhar, Manimahesh, and Manikaran Sahib."],
                ["Plan around conditions", "Confirm access, season, and itinerary details for your dates."],
                ["Coordinate the journey", "Discuss transport and stays alongside your visit."],
            ],
        },
        "educational-tour": {
            eyebrow: "Bring the classroom outside",
            title: "Educational tours in Himachal",
            description: "Plan a group visit focused on Himalayan ecology, local culture, and outdoor learning.",
            image: "assets/images/himachal/Bharmaour%20(1).jpg",
            highlights: [
                ["Learning in the field", "Shape activities around ecology, landscape, and local culture."],
                ["Group planning", "Share your group size, age range, and learning goals."],
                ["Responsible outings", "Discuss supervision, safety, and practical trip arrangements."],
            ],
        },
        "live-tour": {
            eyebrow: "Seasonal updates · Live events",
            title: "Live tours and events",
            description: "Ask about seasonal weather, trail access, and the Manali January Special Tour for a 24-person group.",
            image: "assets/images/himachal/Manali%20(2).jpg",
            highlights: [
                ["Current conditions", "Check seasonal weather, snow, and access before you travel."],
                ["Live trail previews", "Ask about available virtual and on-the-ground updates."],
                ["Manali January Special", "3 Nights & 4 Days · 24-person group · ₹6,599 per person."],
            ],
        },
    };

    var galleryPhotoGroups = [
        {
            folder: "himachal",
            category: "drives",
            captionPrefix: "Himachal scenery",
            files: [
                "Bharmaour (1).jpg", "Bharmaour (2).jpg",
                "chitkul (1).JPG", "chitkul (2).JPG", "chitkul (3).JPG", "chitkul (4).JPG",
                "kinnaur (2).jpg", "kinnaur (3).jpg", "kinnaur (4).jpg", "kinnaur (5).jpg", "kinnaur (6).jpg", "kinnaur (7).jpg",
                "kullu.jpg", "Manali (2).jpg", "Manali.jpg",
                "Shimla (1).jpg", "Shimla (2).jpg", "Shimla (3).jpg", "Shimla .JPG",
                "Spiti (2).jpg", "Spiti.jpg",
            ],
        },
        {
            folder: "himachal",
            category: "treks",
            captionPrefix: "Himachal route scenery",
            files: [
                "chandernahan (2).jpg", "chandernahan. (1).jpg", "chandernahan. (2).jpg",
                "chandernahan. (3).jpg", "chandernahan. (4).jpg", "chandernahan. (5).jpg",
                "chandernahan. (6).jpg", "chandernahan..jpg", "chandernahan.JPG",
                "churdhar (1).jpg", "churdhar (2).jpg", "churdhar (3).jpg", "churdhar.jpg",
                "glen-nature-trails.jpg", "hatu-peak.jpg",
                "himachal-pics (1).jpg", "himachal-pics (2).jpg", "himachal-pics (3).jpg",
                "himachal-pics (4).jpg", "himachal-pics (5).jpg", "himachal-pics (6).jpg",
                "himachal-pics (7).jpg", "himachal-pics (8).jpg", "himachal-pics (9).jpg",
                "himachal-pics (10).jpg", "himachal-pics (11).jpg", "himachal-pics (12).jpg",
                "himachal-pics (13).jpg", "himachal-pics (14).jpg", "himachal-pics (15).jpg",
                "himachal-pics (16).jpg", "himachal-pics (17).jpg", "himachal-pics (18).jpg",
                "himachal-pics (19).jpg", "himachal-pics (20).jpg", "himachal-pics (21).jpg",
                "himachal-pics (22).jpg", "himachal-pics (23).jpg", "himachal-pics (24).jpg",
                "himachal-pics (25).jpg", "himachal-pics (26).jpg",
                "IMG_20190730_184326.jpg", "indrahar-pass.jpg", "kheerganga-lower.jpg",
                "Manimahesh.jpg", "PANO_20190518_063315.jpg", "shali-tibba.jpg",
                "tosh-kalga (1).jpg", "tosh-kalga (2).jpg",
            ],
        },
        {
            folder: "Kalga",
            category: "kalga",
            captionPrefix: "Kalga winter scenery",
            files: ["Kalga_2.jpeg", "Kalga_3.jpg", "Kalga_5.jpg", "Kalga_7.jpg"],
        },
    ];

    var galleryMedia = [];
    galleryPhotoGroups.forEach(function (group) {
        group.files.forEach(function (filename) {
            var encodedPath = [group.folder, filename].map(encodeURIComponent).join("/");
            galleryMedia.push({
                type: "image",
                src: rootPrefix + "assets/images/" + encodedPath,
                category: group.category,
                caption: group.captionPrefix + " — " + filename.replace(/\.[^.]+$/, ""),
            });
        });
    });

    galleryMedia.push(
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-01.mp4",
            poster: rootPrefix + "assets/images/himachal/Manimahesh.jpg",
            category: "videos",
            caption: "Hilltop shrine with prayer flags and tridents.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-02.mp4",
            poster: rootPrefix + "assets/images/himachal/kullu.jpg",
            category: "videos",
            caption: "Mountain stream rushing over valley rocks.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-03.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-pics%20(1).jpg",
            category: "videos",
            caption: "Dusk walk along a pine-lined mountain trail.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-04.mp4",
            poster: rootPrefix + "assets/images/himachal/chitkul%20(1).JPG",
            category: "videos",
            caption: "Narrow-gauge mountain train crossing a bridge.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-05.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-pics%20(2).jpg",
            category: "videos",
            caption: "Night campfire glowing in the hills.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-06.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-pics%20(3).jpg",
            category: "videos",
            caption: "Low sunlight over a mountain hillside and basin.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-07.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-pics%20(4).jpg",
            category: "videos",
            caption: "Alpine meadow with grazing sheep.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-08.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-pics%20(5).jpg",
            category: "videos",
            caption: "Wide green ridge under overcast skies.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-09.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-pics%20(6).jpg",
            category: "videos",
            caption: "Walking across an open ridge overlooking mountain ranges.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-10.mp4",
            poster: rootPrefix + "assets/images/himachal/shali-tibba.jpg",
            category: "videos",
            caption: "Wooden mountain pavilion in a grassy clearing.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-11.mp4",
            poster: rootPrefix + "assets/images/himachal/Spiti.jpg",
            category: "videos",
            caption: "Himachal mountain scenery and field moments.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-12.mp4",
            poster: rootPrefix + "assets/images/himachal/Manali%20(2).jpg",
            category: "videos",
            caption: "Himachal landscapes from the Track Vista gallery.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/Kalga/Kalga.mp4",
            poster: rootPrefix + "assets/images/Kalga/Kalga_2.jpeg",
            category: "videos",
            caption: "Snowy mountain scenery from Kalga.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/Kalga/Kalgavalley.mp4",
            poster: rootPrefix + "assets/images/Kalga/Kalga_3.jpg",
            category: "videos",
            caption: "Snow-covered Kalga valley.",
        }
    );

    function renderHeader() {
        try {
            var host = document.getElementById("site-header");
            if (!host) return;
            var service = document.body && document.body.dataset ? document.body.dataset.service : "";
            var isSolid = Boolean(service && service !== "gallery");

            host.innerHTML =
                '<header class="site-header' + (isSolid ? " header-solid" : "") + '" style="position:fixed;top:0;left:0;right:0;z-index:1000;opacity:1;visibility:visible;">' +
                '<div class="wrap nav-bar">' +
                '<a class="brand" href="' + rootPrefix + 'index.html">' +
                '<img class="brand-logo" src="' + rootPrefix + 'assets/images/track-vista-logo.webp" alt="Track Vista logo">' +
                '<span>Track Vista</span>' +
                '</a>' +
                '<button class="nav-toggle" type="button" aria-expanded="false" aria-label="Toggle menu">Menu</button>' +
                '<nav class="nav-links" aria-label="Primary">' +
                '<a href="' + rootPrefix + 'index.html">Home</a>' +
                '<a href="' + pagesPrefix + 'trekking.html">Treks</a>' +
                '<a href="' + pagesPrefix + 'stay.html">Stays</a>' +
                '<a href="' + pagesPrefix + 'taxi.html">Taxi</a>' +
                '<a href="' + pagesPrefix + 'live-tour.html">Live Tour and Event</a>' +
                '<a href="' + pagesPrefix + 'gallery.html">Gallery</a>' +
                '</nav>' +
                '</div>' +
                '</header>';

            var header = host.querySelector(".site-header");
            var toggle = host.querySelector(".nav-toggle");
            var nav = host.querySelector(".nav-links");
            if (toggle && nav) {
                toggle.addEventListener("click", function () {
                    var open = nav.classList.toggle("is-open");
                    toggle.setAttribute("aria-expanded", String(open));
                });
            }
            if (header && !isSolid) {
                var onScroll = function () {
                    header.classList.toggle("is-scrolled", window.scrollY > 30);
                };
                window.addEventListener("scroll", onScroll, { passive: true });
                onScroll();
            }
        } catch (err) {
            console.error("Header render error:", err);
        }
    }

    function renderFooter() {
        try {
            var host = document.getElementById("site-footer");
            if (!host) return;
            host.innerHTML =
                '<footer class="site-footer">' +
                '<div class="wrap footer-grid">' +
                '<div>' +
                '<h4>Track Vista</h4>' +
                '<p>Local-led Himalayan treks, stays, transport, and seasonal events across Himachal Pradesh.</p>' +
                '<p>WhatsApp: <a href="https://wa.me/' + phone + '" target="_blank" rel="noopener noreferrer">+91 89889 28171</a><br>Email: trackvista446@gmail.com</p>' +
                '</div>' +
                '<div><h4>Services</h4><ul>' +
                serviceLinks.slice(0, 6).map(function (item) {
                    return '<li><a href="' + pagesPrefix + item[1] + '">' + item[0] + '</a></li>';
                }).join("") +
                '</ul></div>' +
                '<div><h4>Explore</h4><ul>' +
                serviceLinks.slice(6).map(function (item) {
                    return '<li><a href="' + pagesPrefix + item[1] + '">' + item[0] + '</a></li>';
                }).join("") +
                '</ul></div>' +
                '</div>' +
                '<div class="wrap footer-bottom">© ' + new Date().getFullYear() + ' Track Vista · Himachal Pradesh</div>' +
                '</footer>';
        } catch (err) {
            console.error("Footer render error:", err);
        }
    }

    function renderServicePage() {
        var host = document.getElementById("service-page-content") || document.getElementById("service-content");
        var service = document.body && document.body.dataset ? document.body.dataset.service : "";
        var page = servicePages[service];
        if (!host || !page) return;

        host.innerHTML =
            '<section class="detail-hero" aria-labelledby="service-title">' +
            '<div class="detail-hero-image" aria-hidden="true" style="background-image:linear-gradient(90deg,#091c13c9,#091c1360 55%,#091c131c),linear-gradient(0deg,#091c13b8,transparent 58%),url(\'' + rootPrefix + page.image + '\')"></div>' +
            '<div class="detail-hero-content wrap">' +
            '<p class="eyebrow">' + page.eyebrow + '</p>' +
            '<h1 id="service-title">' + page.title + '</h1>' +
            '<p>' + page.description + '</p>' +
            '<div class="cta-row"><a class="button button-amber" href="#" data-wa="Hello Track Vista, ' + page.description + '">Ask us on WhatsApp <span aria-hidden="true">↗</span></a>' +
            (service === "trekking" ? '<a class="button button-outline text-link-light" href="#estimator">Estimate a trail day <span aria-hidden="true">↓</span></a>' : "") +
            '</div></div></section>' +
            '<section class="section-pad"><div class="wrap">' +
            '<div class="section-heading"><div><p class="eyebrow">Plan with Track Vista</p><h2>Start with the details.<br><em>We’ll help shape the rest.</em></h2></div><p>' + page.description + '</p></div>' +
            '<div class="price-grid">' + page.highlights.map(function (highlight) {
                return '<article class="price-card"><h3>' + highlight[0] + '</h3><p>' + highlight[1] + '</p></article>';
            }).join("") + '</div>' +
            (service === "trekking" ?
                '<div id="inclusions" class="inclusions-block"></div></div></section>' :
                '<div class="cta-row"><a class="button button-dark" href="' + pagesPrefix + 'gallery.html">Explore the Himachal gallery <span aria-hidden="true">↗</span></a></div></div></section>');
    }

    function wireWhatsAppLinks() {
        document.querySelectorAll("[data-wa]").forEach(function (el) {
            el.setAttribute("href", "https://wa.me/" + phone + "?text=" + encodeURIComponent(el.dataset.wa));
        });
    }

    function initImageFallbacks() {
        document.querySelectorAll("img[data-image-fallback]").forEach(function (img) {
            function useFallback() {
                if (img.dataset.fallbackApplied) return;
                console.warn("Image could not be loaded: " + (img.currentSrc || img.src) + ". Using fallback image: " + img.dataset.imageFallback);
                img.dataset.fallbackApplied = "true";
                img.src = img.dataset.imageFallback;
            }

            img.addEventListener("error", useFallback);
            if (img.complete && img.naturalWidth === 0) useFallback();
        });
    }

    function initTrailSliders() {
        document.querySelectorAll(".trail-image-slider").forEach(function (slider) {
            var imagePaths;
            try {
                imagePaths = JSON.parse(slider.dataset.images || "[]");
            } catch (error) {
                console.error("Invalid route image list for " + slider.getAttribute("aria-label") + ".", error);
                imagePaths = [];
            }

            if (!Array.isArray(imagePaths)) {
                console.error("Route image list must be an array for " + slider.getAttribute("aria-label") + ".");
                imagePaths = [];
            }

            imagePaths = imagePaths.filter(function (path) {
                if (typeof path !== "string" || !path.trim()) {
                    console.warn("Skipping an invalid route image path for " + slider.getAttribute("aria-label") + ".");
                    return false;
                }
                return true;
            });

            var currentIndex = 0;
            var touchStartX = null;

            function showPlaceholder() {
                slider.replaceChildren();
                slider.classList.add("is-unavailable");
                var placeholder = document.createElement("p");
                placeholder.className = "route-image-placeholder";
                placeholder.textContent = "Route images updating — contact us for latest photos.";
                slider.appendChild(placeholder);
            }

            function moveSlide(direction) {
                if (imagePaths.length < 2) return;
                currentIndex = (currentIndex + direction + imagePaths.length) % imagePaths.length;
                render();
            }

            function render() {
                slider.replaceChildren();
                slider.classList.remove("is-unavailable");

                if (!imagePaths.length) {
                    showPlaceholder();
                    return;
                }

                var image = document.createElement("img");
                image.className = "trail-slide-image";
                image.alt = slider.getAttribute("aria-label") || "Route photo";
                image.draggable = false;
                image.loading = "lazy";
                image.decoding = "async";
                image.addEventListener("load", function () {
                    image.classList.add("is-visible");
                });
                image.addEventListener("error", function () {
                    console.warn("Route image could not be loaded: " + image.src + ". Showing the route photo placeholder.");
                    showPlaceholder();
                });

                var frame = document.createElement("div");
                frame.className = "trail-slider-frame";
                frame.appendChild(image);
                slider.appendChild(frame);
                image.src = imagePaths[currentIndex];

                if (slider.dataset.caption) {
                    var caption = document.createElement("p");
                    caption.className = "trail-image-caption";
                    caption.textContent = slider.dataset.caption;
                    slider.appendChild(caption);
                }

                if (imagePaths.length < 2) return;

                var previous = document.createElement("button");
                previous.type = "button";
                previous.className = "trail-slider-arrow trail-slider-previous";
                previous.setAttribute("aria-label", "Previous route photo");
                previous.textContent = "‹";
                previous.addEventListener("click", function () {
                    moveSlide(-1);
                });

                var next = document.createElement("button");
                next.type = "button";
                next.className = "trail-slider-arrow trail-slider-next";
                next.setAttribute("aria-label", "Next route photo");
                next.textContent = "›";
                next.addEventListener("click", function () {
                    moveSlide(1);
                });

                var dots = document.createElement("div");
                dots.className = "trail-slider-dots";
                dots.setAttribute("role", "group");
                dots.setAttribute("aria-label", "Choose route photo");
                imagePaths.forEach(function (path, index) {
                    var dot = document.createElement("button");
                    dot.type = "button";
                    dot.className = "trail-slider-dot" + (index === currentIndex ? " is-active" : "");
                    dot.setAttribute("aria-label", "Show route photo " + (index + 1) + " of " + imagePaths.length);
                    dot.setAttribute("aria-pressed", String(index === currentIndex));
                    dot.addEventListener("click", function () {
                        currentIndex = index;
                        render();
                    });
                    dots.appendChild(dot);
                });

                slider.appendChild(previous);
                slider.appendChild(next);
                slider.appendChild(dots);
            }

            slider.addEventListener("touchstart", function (event) {
                if (event.target instanceof Element && event.target.closest("button")) return;
                touchStartX = event.changedTouches[0].clientX;
            }, { passive: true });
            slider.addEventListener("touchend", function (event) {
                if (touchStartX === null) return;
                var difference = event.changedTouches[0].clientX - touchStartX;
                touchStartX = null;
                if (Math.abs(difference) > 45) moveSlide(difference > 0 ? -1 : 1);
            }, { passive: true });

            render();
        });
    }

    function isProtectedMediaTarget(target) {
        return target instanceof Element && Boolean(target.closest(
            ".gallery-card img, .gallery-card video, .gallery-lightbox img, .gallery-lightbox video, .live-tour-event img, .trail-card img"
        ));
    }

    function initMediaProtection() {
        document.addEventListener("contextmenu", function (event) {
            if (isProtectedMediaTarget(event.target)) event.preventDefault();
        });
        document.addEventListener("dragstart", function (event) {
            if (isProtectedMediaTarget(event.target)) event.preventDefault();
        });
        document.addEventListener("keydown", function (event) {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s" && isProtectedMediaTarget(event.target)) {
                event.preventDefault();
            }
        });
    }

    function renderInclusions() {
        var host = document.getElementById("inclusions");
        if (!host) return;
        host.innerHTML =
            '<div class="inclusions-grid">' +
            '<div><h4>Included on short routes</h4><ul><li>Certified local mountain guide</li><li>Camping &amp; trail essentials</li><li>Lunch &amp; dinner on route</li><li>Base &amp; on-trail stay</li></ul></div>' +
            '<div><h4>Excluded</h4><ul><li>Intercity travel &amp; transit stays</li><li>Personal gear &amp; tips</li><li>Custom 10–15 km route add-ons</li></ul></div>' +
            '</div>';
    }

    function initGallery() {
        var grid = document.getElementById("media-gallery");
        if (!grid) return;

        var lightbox = document.getElementById("gallery-lightbox");
        var lbImg = document.getElementById("gallery-lightbox-image");
        var lbVid = document.getElementById("gallery-lightbox-video");
        var lbCap = document.getElementById("gallery-lightbox-caption");
        var lbClose = lightbox ? lightbox.querySelector(".gallery-lightbox-close") : null;
        var previewObserver = typeof window.IntersectionObserver === "function" ?
            new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    var video = entry.target;
                    if (!entry.isIntersecting) {
                        if (video.dataset.previewActive === "true") {
                            video.dataset.previewActive = "false";
                            video.pause();
                            if (video.readyState > 0) video.currentTime = 0;
                        }
                        return;
                    }
                    if (video.dataset.previewDisabled === "true" || video.dataset.previewActive === "true") return;

                    enforceMutedVideo(video);
                    video.dataset.previewActive = "true";
                    if (video.readyState > 0) video.currentTime = 0;
                    var previewPromise = video.play();
                    if (previewPromise && typeof previewPromise.catch === "function") {
                        previewPromise.catch(function (error) {
                            video.dataset.previewActive = "false";
                            if (error.name === "AbortError") return;
                            video.dataset.previewDisabled = "true";
                            if (error.name !== "NotAllowedError") {
                                console.warn("Gallery video preview could not start:", video.currentSrc || video.src, error);
                            }
                        });
                    }
                });
            }, { threshold: 0.25 }) : null;

        function disableVideoPreview(video) {
            video.dataset.previewDisabled = "true";
            video.dataset.previewActive = "false";
        }

        function enforceMutedVideo(video) {
            video.muted = true;
            video.volume = 0;
            video.playsInline = true;
            video.defaultMuted = true;
            video.disableRemotePlayback = true;
            video.setAttribute("muted", "");
            video.setAttribute("playsinline", "");
            video.setAttribute("disableRemotePlayback", "");
            video.setAttribute("controlsList", "nodownload noplaybackrate noremoteplayback");
        }

        function lockVideoAudio(video) {
            ["loadedmetadata", "play", "playing", "volumechange"].forEach(function (eventName) {
                video.addEventListener(eventName, function () {
                    enforceMutedVideo(video);
                });
            });
            enforceMutedVideo(video);
        }

        function prepareGalleryVideo(video) {
            video.controls = true;
            lockVideoAudio(video);
            video.setAttribute("preload", "metadata");
            video.addEventListener("timeupdate", function () {
                enforceMutedVideo(video);
                if (video.dataset.previewActive === "true" && video.currentTime >= 5) {
                    video.currentTime = 0;
                }
            });
            video.addEventListener("play", function () {
                if (video.dataset.previewActive !== "true") disableVideoPreview(video);
            });
            video.addEventListener("pause", function () {
                if (video.dataset.previewActive === "true") disableVideoPreview(video);
            });
            video.addEventListener("webkitbeginfullscreen", function () {
                disableVideoPreview(video);
            });
            if (previewObserver) previewObserver.observe(video);
        }

        document.addEventListener("fullscreenchange", function () {
            var fullscreenVideo = document.fullscreenElement;
            if (fullscreenVideo && grid.contains(fullscreenVideo)) disableVideoPreview(fullscreenVideo);
        });

        if (lbVid) lockVideoAudio(lbVid);

        function openLightbox(item) {
            if (!lightbox || !lbImg || !lbVid) return;
            if (lbCap) lbCap.textContent = item.caption;
            var playLightboxVideo = false;
            if (item.type === "video") {
                lbImg.hidden = true;
                lbVid.hidden = false;
                lbVid.src = item.src;
                lbVid.poster = item.poster || "";
                lbVid.controls = true;
                enforceMutedVideo(lbVid);
                lbVid.setAttribute("preload", "metadata");
                lbVid.dataset.previewActive = "false";
                playLightboxVideo = true;
            } else {
                lbVid.pause();
                lbVid.removeAttribute("src");
                lbVid.hidden = true;
                lbImg.hidden = false;
                lbImg.src = item.src;
                lbImg.alt = item.caption;
            }
            if (typeof lightbox.showModal === "function") lightbox.showModal();
            if (playLightboxVideo) {
                var lightboxPromise = lbVid.play();
                if (lightboxPromise && typeof lightboxPromise.catch === "function") {
                    lightboxPromise.catch(function (error) {
                        if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
                            console.warn("Gallery video playback could not start:", lbVid.currentSrc || lbVid.src, error);
                        }
                    });
                }
            }
        }

        function render(filter) {
            var items = galleryMedia.filter(function (item) {
                if (filter === "all") return true;
                if (filter === "videos") return item.type === "video";
                if (filter === "kalga") return item.src.indexOf("/Kalga/") !== -1;
                return item.category === filter;
            });
            grid.querySelectorAll("video").forEach(function (video) {
                if (previewObserver) previewObserver.unobserve(video);
                video.pause();
            });
            grid.innerHTML = "";
            items.forEach(function (item) {
                var card = document.createElement("figure");
                card.className = "gallery-card";
                if (item.type === "video") {
                    card.innerHTML =
                        '<video src="' + item.src + '"' + (item.poster ? ' poster="' + item.poster + '"' : '') + ' controls muted playsinline disableRemotePlayback controlsList="nodownload noplaybackrate noremoteplayback" preload="metadata"></video>' +
                        '<figcaption class="gallery-card-body"><p class="gallery-card-caption">' + item.caption + '</p></figcaption>';
                    prepareGalleryVideo(card.querySelector("video"));
                } else {
                    card.innerHTML =
                        '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy" draggable="false">' +
                        '<figcaption class="gallery-card-body"><p class="gallery-card-caption">' + item.caption + '</p></figcaption>';
                }
                card.addEventListener("click", function (event) {
                    var clickedVideo = event.target.closest("video");
                    if (clickedVideo) {
                        disableVideoPreview(clickedVideo);
                        return;
                    }
                    openLightbox(item);
                });
                grid.appendChild(card);
            });
        }

        document.querySelectorAll(".gallery-filter").forEach(function (btn) {
            btn.addEventListener("click", function () {
                document.querySelectorAll(".gallery-filter").forEach(function (b) {
                    b.classList.remove("is-active");
                    b.setAttribute("aria-pressed", "false");
                });
                btn.classList.add("is-active");
                btn.setAttribute("aria-pressed", "true");
                render(btn.dataset.filter || "all");
            });
        });

        if (lbClose && lightbox) {
            lbClose.addEventListener("click", function () {
                if (lbVid) lbVid.pause();
                if (typeof lightbox.close === "function") lightbox.close();
            });
            lightbox.addEventListener("click", function (e) {
                if (e.target === lightbox) {
                    if (lbVid) lbVid.pause();
                    if (typeof lightbox.close === "function") lightbox.close();
                }
            });
            lightbox.addEventListener("close", function () {
                if (lbVid) lbVid.pause();
            });
        }
        render("all");
    }

    function initAll() {
        renderHeader();
        renderFooter();
        renderServicePage();
        wireWhatsAppLinks();
        initMediaProtection();
        initImageFallbacks();
        initTrailSliders();
        renderInclusions();
        initGallery();
        hidePreloader();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAll);
    } else {
        initAll();
    }
    window.addEventListener("load", hidePreloader);
    setTimeout(hidePreloader, 1500);
}());