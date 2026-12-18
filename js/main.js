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

    var galleryMedia = [
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-01.jpg",
            category: "treks",
            caption: "Snow-covered hilltop shrine under clear Himachal skies.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-02.jpg",
            category: "drives",
            caption: "Winter hillside town dusted with fresh snow.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-03.jpg",
            category: "drives",
            caption: "Snow-lined mountain lane beneath frosted trees.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-04.jpg",
            category: "drives",
            caption: "Snowy ridge and church beneath blue winter sky.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-05.jpg",
            category: "treks",
            caption: "Green terraced hills and ridge views in Himachal.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-06.jpg",
            category: "treks",
            caption: "High-altitude alpine meadow camp surrounded by ridges.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-07.jpg",
            category: "treks",
            caption: "Dramatic rocky peaks rising above the valley.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-08.jpg",
            category: "treks",
            caption: "Flock grazing across an open Himalayan pasture.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-09.jpg",
            category: "treks",
            caption: "Wooden footbridge crossing a rocky mountain stream.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/himachal/himachal-10.jpg",
            category: "treks",
            caption: "Traditional Kath-Kuni timber temple in the valley.",
        },

        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/Kalga_1.jpg",
            category: "kalga",
            caption: "Winter morning prayer flags and snow-covered fence in Kalga.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/Kalga_2.jpeg",
            category: "kalga",
            caption: "Snowy trees and painted cottage exterior in Kalga.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/Kalga_3.jpg",
            category: "kalga",
            caption: "Prayer flags stretching above a snow-covered shelter in Kalga.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/Kalga_5.jpg",
            category: "kalga",
            caption: "Forest ridge and colorful prayer flags in Kalga winter.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/Kalga_6.jpg",
            category: "kalga",
            caption: "Frost-coated orchard branches against the blue dusk sky.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/Kalga_7.jpg",
            category: "kalga",
            caption: "Wooden ladder and mountain stay blanketed in snow.",
        },
        {
            type: "image",
            src: rootPrefix + "assets/images/Kalga/kalga_newyear_party_poster.jpg",
            category: "kalga",
            caption: "Kalga New Year Party poster · 30 Dec – 1 Jan.",
        },

        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-01.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-01.jpg",
            category: "videos",
            caption: "Hilltop shrine with prayer flags and tridents.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-02.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-09.jpg",
            category: "videos",
            caption: "Mountain stream rushing over valley rocks.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-03.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-03.jpg",
            category: "videos",
            caption: "Dusk walk along a pine-lined mountain trail.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-04.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-02.jpg",
            category: "videos",
            caption: "Narrow-gauge mountain train crossing a bridge.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-05.mp4",
            poster: rootPrefix + "assets/images/Kalga/kalga_newyear_party_poster.jpg",
            category: "videos",
            caption: "Night campfire glowing in the hills.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-06.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-05.jpg",
            category: "videos",
            caption: "Low sunlight over a mountain hillside and basin.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-07.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-08.jpg",
            category: "videos",
            caption: "Alpine meadow with grazing sheep.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-08.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-06.jpg",
            category: "videos",
            caption: "Wide green ridge under overcast skies.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-09.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-07.jpg",
            category: "videos",
            caption: "Walking across an open ridge overlooking mountain ranges.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/gallery/trackvista-reel-10.mp4",
            poster: rootPrefix + "assets/images/himachal/himachal-10.jpg",
            category: "videos",
            caption: "Wooden mountain pavilion in a grassy clearing.",
        },

        {
            type: "video",
            src: rootPrefix + "assets/videos/Kalga/Kalga.mp4",
            poster: rootPrefix + "assets/images/Kalga/Kalga_1.jpg",
            category: "videos",
            caption: "Snowy yard and camp shelter in Kalga.",
        },
        {
            type: "video",
            src: rootPrefix + "assets/videos/Kalga/Kalgavalley.mp4",
            poster: rootPrefix + "assets/images/Kalga/Kalga_3.jpg",
            category: "videos",
            caption: "Pan across snow-covered prayer flags and Kalga valley.",
        },
    ];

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

    function wireWhatsAppLinks() {
        document.querySelectorAll("[data-wa]").forEach(function (el) {
            el.setAttribute("href", "https://wa.me/" + phone + "?text=" + encodeURIComponent(el.dataset.wa));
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
        var soundBtn = document.getElementById("gallery-sound-toggle");

        function openLightbox(item) {
            if (!lightbox || !lbImg || !lbVid) return;
            if (lbCap) lbCap.textContent = item.caption;
            if (item.type === "video") {
                lbImg.hidden = true;
                lbVid.hidden = false;
                lbVid.src = item.src;
                lbVid.poster = item.poster || "";
                lbVid.muted = true;
                lbVid.setAttribute("playsinline", "");
                lbVid.setAttribute("preload", "metadata");
                if (soundBtn) {
                    soundBtn.hidden = false;
                    soundBtn.textContent = "Turn sound on";
                    soundBtn.setAttribute("aria-pressed", "false");
                }
                lbVid.play().catch(function () { });
            } else {
                lbVid.pause();
                lbVid.removeAttribute("src");
                lbVid.hidden = true;
                lbImg.hidden = false;
                lbImg.src = item.src;
                lbImg.alt = item.caption;
                if (soundBtn) soundBtn.hidden = true;
            }
            if (typeof lightbox.showModal === "function") lightbox.showModal();
        }

        function render(filter) {
            var items = galleryMedia.filter(function (item) {
                if (filter === "all") return true;
                if (filter === "videos") return item.type === "video";
                if (filter === "kalga") return item.src.indexOf("/Kalga/") !== -1;
                return item.category === filter;
            });
            grid.innerHTML = "";
            items.forEach(function (item) {
                var card = document.createElement("figure");
                card.className = "gallery-card";
                if (item.type === "video") {
                    card.innerHTML =
                        '<video src="' + item.src + '"' + (item.poster ? ' poster="' + item.poster + '"' : '') + ' muted loop playsinline preload="metadata"></video>' +
                        '<figcaption class="gallery-card-body"><p class="gallery-card-caption">' + item.caption + '</p></figcaption>';
                } else {
                    card.innerHTML =
                        '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy">' +
                        '<figcaption class="gallery-card-body"><p class="gallery-card-caption">' + item.caption + '</p></figcaption>';
                }
                card.addEventListener("click", function () { openLightbox(item); });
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
        }
        if (soundBtn && lbVid) {
            soundBtn.addEventListener("click", function () {
                var nextMuted = !lbVid.muted;
                lbVid.muted = nextMuted;
                soundBtn.textContent = nextMuted ? "Turn sound on" : "Mute sound";
                soundBtn.setAttribute("aria-pressed", String(!nextMuted));
            });
        }

        render("all");
    }

    function initAll() {
        renderHeader();
        renderFooter();
        wireWhatsAppLinks();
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