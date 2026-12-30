# Changelog

## 1.3.10 – December 9, 2026

* fixed: the cursor circle looked blurry in Safari while it grew over links and buttons.
* fixed: a magnetic button could show a doubled copy of its content in Safari.

## 1.3.9 – December 7, 2026

* added: the arts_cursor_follower/plugin_enabled filter lets a theme turn the plugin off.

## 1.3.8 – December 3, 2026

* added: Multiply blend mode, so a colored cursor keeps its color on light sites.
* added: Screen blend mode, so a colored cursor keeps its color on dark sites.

## 1.3.7 – December 1, 2026

* improved: a lighter stylesheet for integrations that run the cursor without Elementor.

## 1.3.6 – November 24, 2026

* improved: Elementor's cache is cleared once after an update, so pages show what changed.
* improved: confirmed compatibility with WordPress 7.2.
* fixed: an unreadable cursor setting could break the cursor or keep it from starting.

## 1.3.5 – November 16, 2026

* added: visitors whose system asks for reduced motion now keep their regular cursor.
* added: the arts/reduced_motion/enabled filter to show the cursor to them anyway.

## 1.3.4 – November 10, 2026

* fixed: the cursor could jerk backwards for a moment as it started to move.

## 1.3.3 – November 2, 2026

* fixed: cursor settings were missing when Elementor was network-activated on a multisite.

## 1.3.2 – October 27, 2026

* improved: the first mouse movement no longer causes a brief slowdown on large pages.

## 1.3.1 – October 13, 2026

* added: createCursorApp() and createCursorGate() run the cursor outside WordPress.

## 1.3.0 – September 24, 2026

* added: suspendTargets() lets integrations pause hover effects, as in page transitions.
* improved: cursor effects start more smoothly on pages with many interactive elements.
* improved: the loading spinner stops using resources as soon as it disappears.
* fixed: the cursor drifted off sticky and fixed magnetic buttons while the page scrolled.

## 1.2.0 – September 20, 2026

* added: bindDrag() lets integrations show drag feedback from their own gesture state.
* added: the press option changes an element's cursor while the mouse button is held.
* added: window.artsCursor.observe() tells integrations when the cursor starts or stops.
* improved: the cursor updates after a click changes what is under it, as in menus.
* improved: the plugin no longer slows down content changes on large pages in Chrome.
* fixed: the cursor could shrink twice on a magnetic element with a custom Element Scale.

## 1.1.0 – August 17, 2026

* added: refresh() updates the cursor when content changes under a resting pointer.
* improved: the circle shrinks away before the loading spinner grows in.
* improved: lightbox cursor settings have their own Cursor Effects section.
* fixed: the cursor was hidden under the admin bar, popups and some lightboxes.
* fixed: the cursor stayed over an embedded video or map after the pointer moved into it.
* fixed: text or an icon from the previous element could stay between the drag arrows.

## 1.0.4 – August 13, 2026

* improved: confirmed compatibility with WordPress 7.1.

## 1.0.3 – August 13, 2026

* added: Element Scale setting under Magnetic to shrink or grow the held element.

## 1.0.2 – August 11, 2026

* improved: now requires WordPress 6.2 or newer.
* fixed: the no-cursor-follower class was lost when another plugin set an html class.

## 1.0.1 – August 11, 2026

* fixed: the cursor jumped on the first magnetic hover after scrolling in a sticky header.

## 1.0.0 – August 11, 2026

Initial release.
