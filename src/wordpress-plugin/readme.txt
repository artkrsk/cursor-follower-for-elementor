=== Arts Cursor Follower for Elementor ===
Contributors: artemsemkin
Tags: cursor, custom cursor, cursor effects, mouse cursor, elementor
Requires at least: 6.2
Tested up to: 7.2
Requires PHP: 8.0
Stable tag: 1.3.10
License: GPLv3
License URI: https://www.gnu.org/licenses/gpl-3.0
GitHub Plugin URI: https://github.com/artkrsk/cursor-follower-for-elementor/

An animated cursor follower for Elementor: magnetic buttons, link highlights, text and icon hints, drag effects. Loads nothing on touch devices.

== Description ==

Cursor Follower adds an animated custom cursor to your Elementor site. It trails the mouse with a smooth lag, grows over links, pulls itself onto buttons, and turns slides and images into labeled targets: "Drag", "Zoom", "View Project".

This is a plugin you judge by feel. Press Live Preview above and move your mouse around.

One thing it is not: a static cursor image swapper. If you want to replace the pointer with a PNG, plenty of plugins do that. Cursor Follower is a motion engine that reacts to what's under the pointer.

Live demos and developer documentation: https://artkrsk.github.io/cursor-follower-for-elementor/

= ✅ Used in these themes =

These portfolio themes get their custom cursor from this plugin. Each has a live demo:

* **[Velum](https://artemsemkin.com/themes/velum/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=cursor-follower-for-elementor)**: for architects and interior designers
* **[Trigger](https://artemsemkin.com/themes/trigger/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=cursor-follower-for-elementor)**: for photographers and filmmakers
* **[Asli](https://artemsemkin.com/themes/asli/?utm_source=wordpress.org&utm_medium=referral&utm_campaign=cursor-follower-for-elementor)**: for photographers and creative studios

= The effects =

* **Link highlight.** The cursor grows and fades over links and buttons. On by default, works everywhere.
* **Magnetic hover.** Buttons, icons and carousel arrows pull the cursor onto themselves. Switched on per widget, tuned globally. No HTML classes to hand-edit, and none of it is paywalled.
* **Text and icon hints.** A pill follows the cursor across linked images, portfolio cards and slides. Change the wording per widget, or swap the text for any Elementor icon, SVG included.
* **Drag hints for carousels.** Three styles: a text pill that grows arrows as you drag, the same pill with its arrows always out, or arrows only with a dot that stands in for the native cursor once you press.
* **Elastic squash and click feedback.** The cursor stretches along its own movement and dips when pressed. Both optional, both tunable.
* **Blend modes.** Difference, exclusion, multiply and screen, per state, so the cursor stays readable over photos and dark sections.
* **Loading state.** A spinner takes over the cursor while something is in flight. Developers can toggle it from JavaScript, along with a busy-pointer state.

= Built for Elementor, not "compatible with page builders" =

Most cursor plugins ship one global effect and tell you to add CSS classes. This one plugs into Elementor itself:

* A Cursor Follower tab in Site Settings covers the whole cursor: size, colors, borders, blend modes, hint typography, follow smoothing and transition timing, plus per-state overrides for highlight, magnetic and hints, and the loading spinner's color. Changes apply live in the editor.
* A Cursor Effects section appears inside the widgets themselves: Button, Icon, Icon Box, Image, Image Box, Social Icons, Call to Action, Flip Box, Slides, Portfolio, and every carousel including the new nested Carousel. Each widget only shows the effects that make sense for it.
* The defaults already work. Carousel arrows and dots become magnetic, carousels get a drag hint, portfolio cards get a "View Project" pill, and the Elementor Lightbox gets magnetic navigation, before you touch a single setting.
* Elementor Free and Pro widgets are both covered.

= Performance, in numbers =

Every cursor plugin calls itself lightweight. Here are actual numbers:

* Visitors get one inline block — the loader plus your settings, about 1.7 KB gzipped. On mouse and trackpad devices the cursor's stylesheet loads with the page and the engine script on the first mouse movement, around 13 KB gzipped together.
* Phones and tablets never produce that movement, so they download zero bytes of engine code.
* No jQuery. No dependencies.
* The cursor moves by writing a single transform per frame, and its state changes are CSS transitions. The JavaScript goes to sleep whenever the cursor is at rest.
* Caching and optimizer plugins are accounted for: the loader carries the standard opt-out markers so Autoptimize, WP Rocket and similar tools leave it alone.

== Installation ==

1. Install and activate Elementor (the free version is fine).
2. Install and activate Arts Cursor Follower for Elementor.
3. Browse your site. The defaults are already on. To restyle the cursor, open Elementor's Site Settings and find the Cursor Follower tab.

Or press Live Preview on this page and try it without installing anything.

== Frequently Asked Questions ==

= Will it slow down my site? =

Visitors download one inline block of about 1.7 KB gzipped — the loader plus your settings. The engine itself, around 13 KB gzipped, loads its stylesheet with the page and its script after the first mouse movement, and phones and tablets never load either. The JavaScript sleeps while the cursor is idle.

= What happens on phones and tablets? =

Nothing, on purpose. There is no mouse to follow, so the engine never downloads and the native touch experience is untouched.

= Does it replace my visitor's real cursor? =

No. The follower draws alongside the native cursor, so pointing stays precise. The one exception is the arrows-only drag style, which hides the native cursor while you're pressing and brings it back when you let go.

= Does it need Elementor Pro? =

No. It works with free Elementor, and if you have Pro, widgets like Media Carousel, Testimonial Carousel, Slides and Portfolio get their own Cursor Effects too.

= Can I change the hint wording, like "Drag" or "View Project"? =

Yes, per widget, in its Cursor Effects section. You can also replace the text with an icon. The built-in wording is translation-ready.

= Does it work with my theme? =

It's theme-agnostic: the plugin builds its own markup and ships styles in a CSS cascade layer, so your theme's CSS keeps the upper hand. Blend modes keep the cursor readable on busy backgrounds.

= Does it work with caching and optimization plugins? =

Yes. The loader is marked so optimizers (Autoptimize, WP Rocket, LiteSpeed Cache and others) skip it instead of deferring or combining it.

= Does it work with smooth scrolling? =

Yes. Magnetic effects stay glued to their targets while the page scrolls, including under Lenis-based smooth scrolling.

= How do I turn it off? =

Deactivate the plugin, or for conditional control use the "arts_cursor_follower/enabled" PHP filter. Individual effects have their own switches in Site Settings and per widget.

== Screenshots ==

1. The Cursor Follower tab sits with Elementor's own Site Settings, next to Lightbox and Custom CSS.
2. Site Settings: cursor size, background and border colors, border width and blend mode, with a section per visual state below.
3. Slides: magnetic arrows and dots, a drag hint set to the arrows-only style, and a magnetic pull on the slide button.
4. Media Carousel: a "Drag" text hint for the gesture, plus a separate icon hint for slides that open a lightbox or a link.
5. Portfolio: a "View Project" pill following the cursor across a card, live in the editor preview.

== Changelog ==

= 1.3.10 – December 9, 2026 =
* fixed: the cursor circle looked blurry in Safari while it grew over links and buttons.
* fixed: a magnetic button could show a doubled copy of its content in Safari.

= 1.3.9 – December 7, 2026 =
* added: the arts_cursor_follower/plugin_enabled filter lets a theme turn the plugin off.

= 1.3.8 – December 3, 2026 =
* added: Multiply blend mode, so a colored cursor keeps its color on light sites.
* added: Screen blend mode, so a colored cursor keeps its color on dark sites.

= 1.3.7 – December 1, 2026 =
* improved: a lighter stylesheet for integrations that run the cursor without Elementor.

= 1.3.6 – November 24, 2026 =
* improved: Elementor's cache is cleared once after an update, so pages show what changed.
* improved: confirmed compatibility with WordPress 7.2.
* fixed: an unreadable cursor setting could break the cursor or keep it from starting.

= 1.3.5 – November 16, 2026 =
* added: visitors whose system asks for reduced motion now keep their regular cursor.
* added: the arts/reduced_motion/enabled filter to show the cursor to them anyway.

= 1.3.4 – November 10, 2026 =
* fixed: the cursor could jerk backwards for a moment as it started to move.

= 1.3.3 – November 2, 2026 =
* fixed: cursor settings were missing when Elementor was network-activated on a multisite.

= 1.3.2 – October 27, 2026 =
* improved: the first mouse movement no longer causes a brief slowdown on large pages.

= 1.3.1 – October 13, 2026 =
* added: createCursorApp() and createCursorGate() run the cursor outside WordPress.

= 1.3.0 – September 24, 2026 =
* added: suspendTargets() lets integrations pause hover effects, as in page transitions.
* improved: cursor effects start more smoothly on pages with many interactive elements.
* improved: the loading spinner stops using resources as soon as it disappears.
* fixed: the cursor drifted off sticky and fixed magnetic buttons while the page scrolled.

= 1.2.0 – September 20, 2026 =
* added: bindDrag() lets integrations show drag feedback from their own gesture state.
* added: the press option changes an element's cursor while the mouse button is held.
* added: window.artsCursor.observe() tells integrations when the cursor starts or stops.
* improved: the cursor updates after a click changes what is under it, as in menus.
* improved: the plugin no longer slows down content changes on large pages in Chrome.
* fixed: the cursor could shrink twice on a magnetic element with a custom Element Scale.

= 1.1.0 – August 17, 2026 =
* added: refresh() updates the cursor when content changes under a resting pointer.
* improved: the circle shrinks away before the loading spinner grows in.
* improved: lightbox cursor settings have their own Cursor Effects section.
* fixed: the cursor was hidden under the admin bar, popups and some lightboxes.
* fixed: the cursor stayed over an embedded video or map after the pointer moved into it.
* fixed: text or an icon from the previous element could stay between the drag arrows.

= 1.0.4 – August 13, 2026 =
* improved: confirmed compatibility with WordPress 7.1.

= 1.0.3 – August 13, 2026 =
* added: Element Scale setting under Magnetic to shrink or grow the held element.

= 1.0.2 – August 11, 2026 =
* improved: now requires WordPress 6.2 or newer.
* fixed: the no-cursor-follower class was lost when another plugin set an html class.

= 1.0.1 – August 11, 2026 =
* fixed: the cursor jumped on the first magnetic hover after scrolling in a sticky header.

= 1.0.0 – August 11, 2026 =
Initial release.
