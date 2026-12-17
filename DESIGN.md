# Track Vista visual system

## Surface

Static, multi-page Himachal travel website. The homepage is an agency and services overview; visitors follow a service link to its dedicated page for highlights, sample options, itineraries, inclusions and booking. Service forms prepare the same trip details for WhatsApp or email.

## World

An alpine field guide rather than a booking-engine template: full-bleed mountain photography, layered pine ridgelines, trail markers, restrained topographic forms, and editorial compositions. The world uses deep alpine pine (#1B3B2B), crisp snow white (#F8FAF9), trail amber (#D98A2B), and slate charcoal (#121A17). Manrope carries navigation and display UI; DM Sans is used for body copy, with Georgia for expressive italic emphasis. The supplied logo is paired with the tagline “Where Every Turn Finds a Peak.”

## Components and behavior

- Fixed navigation becomes a 12px frosted-glass surface after scrolling; services live in a native disclosure menu.
- Trail cards show the route variant, round-trip distance band, difficulty and relevant WhatsApp action.
- Under-10-km round-trip trek variants use the stated per-person, per-day rates. 10–15-km routes require a custom WhatsApp quote. Full longer itineraries are identified as such.
- The estimator updates price from days, travelers and porter option, or switches to a quote request for custom routes.
- The homepage is the full agency overview: service discovery, featured trails, pricing/inclusions, and the live estimator are all available there, with complete trail pages also on trekking and hiking.
- The homepage gallery combines the supplied regional photos and short travel clips in filterable trek, stay and drive groupings. Photo and video selections open a keyboard-dismissable native lightbox; gallery video playback is on-demand, starts muted, and offers an explicit sound toggle.
- A dedicated Gallery page presents the complete media collection; the homepage keeps the gallery showcase and links through to the full page. Gallery navigation resolves to the dedicated page from every route.
- Service pages share navigation, footer, photo gallery, visible highlights, service-specific sample options and itineraries, planning details, and a booking form that pre-fills WhatsApp or email.
- At phone widths, the navigation collapses to a scrollable disclosure menu, body copy and form controls use readable touch sizing, and the trek inclusions table reflows into labeled rows. Mobile-only layout rules preserve the desktop composition.
- Scroll reveals, hero parallax, count-up stats and subtle pointer tilt degrade to native CSS/IntersectionObserver behavior and respect reduced-motion preferences.
- WhatsApp messages are the sole phone-contact path. The displayed number is paired with “WhatsApp Messages Only (No Calls)”.

## Content and assets

The supplied logo is used in the shared header and footer. The user's 45 supplied photos are optimized, orientation-corrected and stripped of metadata into `assets/images/himachal/`; the homepage photo collection labels them at the region level because the files do not identify exact destinations. Twelve clips are compressed to silent MP4 files for the Live Tour page. The homepage gallery also uses 12 mobile-optimized MP4 versions with their supplied audio, separate from the silent clips. The site does not fabricate traveler reviews.

## Hosting

No build step or package manager is required. Serve `index.html` from the repository root on GitHub Pages. Shared styles and scripts use root-relative-to-page links that work for both a custom domain and a project subpath.
