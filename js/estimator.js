(function () {
    "use strict";
    var rates = { without: 3500, with: 5000 };
    var trails = [
        { value: "hatu", label: "Hatu Peak short return · under 10 km (confirm summit)", custom: false },
        { value: "shali", label: "Shali Tibba · 10–15 km route", custom: true },
        { value: "triund", label: "Triund short return · under 10 km (not summit)", custom: false },
        { value: "kheerganga", label: "Kheerganga lower route · 10–15 km (not full route)", custom: true },
        { value: "tosh", label: "Tosh / Kalga village walk · under 10 km", custom: false },
        { value: "churdhar", label: "Churdhar foothills · 10–15 km (not summit)", custom: true },
        { value: "chandernahan", label: "Chandernahan approach · 10–15 km (not lake itinerary)", custom: true },
        { value: "other-short", label: "Other confirmed trail under 10 km", custom: false },
        { value: "other-custom", label: "Other trail · 10–15 km", custom: true }
    ];

    function readClamped(input, min, max, writeBack) {
        var value = parseInt(input.value, 10);
        if (!Number.isFinite(value)) value = min;
        value = Math.max(min, Math.min(max, value));
        if (writeBack) input.value = String(value);
        return value;
    }

    function initTrailEstimator() {
        var root = document.getElementById("price-estimator");
        if (!root || root.dataset.ready) return;
        root.dataset.ready = "true";
        root.innerHTML =
            '<h3>Estimate your trail day</h3>' +
            '<div class="form-grid">' +
            '<div class="field field-full"><label for="estimate-trail">Choose a route</label>' +
            '<select id="estimate-trail" name="trail">' +
            trails.map(function (trail) {
                return '<option value="' + trail.value + '" data-custom="' + trail.custom + '">' + trail.label + '</option>';
            }).join("") +
            '</select>' +
            '</div>' +
            '<div class="field"><label for="estimate-days">Days</label><input id="estimate-days" type="number" min="1" max="30" value="1" inputmode="numeric"></div>' +
            '<div class="field"><label for="estimate-people">Number of people</label><input id="estimate-people" type="number" min="1" max="50" value="1" inputmode="numeric"></div>' +
            '</div>' +
            '<div class="estimator-options" role="radiogroup" aria-label="Porter option">' +
            '<label class="radio-option"><input type="radio" name="porter" value="without" checked> Without porter · ₹3,500/person/day</label>' +
            '<label class="radio-option"><input type="radio" name="porter" value="with"> With porter · ₹5,000/person/day</label>' +
            '</div>' +
            '<div class="estimate-breakdown">' +
            '<div class="estimate-total"><span id="estimate-label">Estimated total</span><strong id="estimate-total">₹3,500</strong></div>' +
            '<div class="estimate-items"><span>✓ 1 certified local guide</span><span>✓ Complete camping gear</span><span>✓ Lunch &amp; dinner</span><span>✓ Base &amp; on-trail stay</span></div>' +
            '<p class="estimate-warning">Excludes Travel &amp; Transit Stay</p>' +
            '<p class="estimate-custom" id="estimate-custom">This route needs a custom quote via WhatsApp. Porter pricing is not automatically applied.</p>' +
            '</div>' +
            '<a class="button button-dark" id="estimate-send" href="#" target="_blank" rel="noopener noreferrer">Send quote on WhatsApp <span>↗</span></a>' +
            '<p class="estimator-hint">Estimate only; route and availability are confirmed with Track Vista.</p>';

        var select = root.querySelector("#estimate-trail");
        var days = root.querySelector("#estimate-days");
        var people = root.querySelector("#estimate-people");
        var total = root.querySelector("#estimate-total");
        var label = root.querySelector("#estimate-label");
        var customNotice = root.querySelector("#estimate-custom");
        var send = root.querySelector("#estimate-send");

        function update(writeBack) {
            var option = select.options[select.selectedIndex];
            var isCustom = option.dataset.custom === "true";
            var dayCount = readClamped(days, 1, 30, writeBack);
            var personCount = readClamped(people, 1, 50, writeBack);
            var checkedPorter = root.querySelector('input[name="porter"]:checked');
            var porter = checkedPorter ? checkedPorter.value : "without";
            var rate = rates[porter];
            var message = "Hello Track Vista, please help me plan " + option.text + ". Days: " + dayCount + ". People: " + personCount + ". Porter: " + (porter === "with" ? "with porter" : "without porter") + ".";

            if (isCustom) {
                total.textContent = "Custom quote";
                label.textContent = "Route quote";
                customNotice.classList.add("is-visible");
                message += " This route requires a custom WhatsApp quote; please confirm the route distance and inclusions.";
            } else {
                total.textContent = "₹" + (rate * dayCount * personCount).toLocaleString("en-IN");
                label.textContent = "Estimated total · ₹" + rate.toLocaleString("en-IN") + " / person / day";
                customNotice.classList.remove("is-visible");
            }

            var waPhone = window.trackVista ? window.trackVista.phone : "918988928171";
            send.href = "https://wa.me/" + waPhone + "?text=" + encodeURIComponent(message);
        }

        [select, days, people].forEach(function (el) {
            el.addEventListener("input", function () { update(false); });
            el.addEventListener("change", function () { update(true); });
        });
        root.querySelectorAll('input[name="porter"]').forEach(function (radio) {
            radio.addEventListener("change", function () { update(true); });
        });
        update(true);
    }

    window.initTrailEstimator = initTrailEstimator;
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTrailEstimator);
    } else {
        initTrailEstimator();
    }
}());