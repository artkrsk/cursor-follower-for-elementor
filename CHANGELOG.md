# Changelog

## 1.3.10 – December 9, 2026

* fixed: the cursor circle no longer looks blurry in Safari while it grows over links and buttons.
* fixed: a button pulled by the magnetic effect no longer shows a doubled or stale copy of its content in Safari.

## 1.3.9 – December 7, 2026

* added: themes that ship their own cursor can now switch this plugin off completely, including in the Elementor editor preview, with the arts_cursor_follower/plugin_enabled filter.

## 1.3.8 – December 3, 2026

* added: Multiply and Screen blend modes for the cursor, its hints, link highlight and magnetic effect, so a coloured cursor keeps its true colour on light or dark sites.

## 1.3.7 – December 1, 2026

* improved: the stylesheet for integrations outside WordPress no longer carries Elementor-only rules, so it is lighter on pages without Elementor.

## 1.3.6 – November 24, 2026

* improved: Elementor's cached styles and markup are now cleared once after an update, so changes in a new version show up on existing pages.
* fixed: a cursor setting on an element that the cursor cannot read no longer breaks the cursor on that element or stops it from starting.

## 1.3.5 – November 16, 2026

* added: the cursor follower now stays off for visitors whose system asks for reduced motion, leaving the regular cursor in place, and follows that setting when it changes, without a reload. Developers can switch this off with the arts/reduced_motion/enabled filter.

## 1.3.4 – November 10, 2026

* fixed: the cursor no longer jitters backwards for a moment when it first appears on the page.

## 1.3.3 – November 2, 2026

* fixed: the cursor now picks up your Elementor Site Settings and per-widget Cursor Effects when Elementor is network-activated on a multisite.

## 1.3.2 – October 27, 2026

* improved: the cursor's first mouse movement no longer causes a brief slowdown on large pages.

## 1.3.1 – October 13, 2026

* added: integrations outside WordPress can now start, load on demand and cleanly tear down the cursor through createCursorApp and createCursorGate, with ready-to-use ESM, type and style builds.

## 1.3.0 – September 24, 2026

* improved: cursor effects initialize more smoothly on pages with many interactive elements.
* improved: the loading spinner stops using resources once it disappears.
* fixed: the cursor now stays aligned with sticky and fixed buttons and carousel arrows while you scroll.

## 1.2.0 – September 20, 2026

* added: integrations can now drive drag cursor feedback from their real gesture state, including the pressed state before a drag begins.
* added: integrations can safely observe cursor initialization, replacement and teardown through window.artsCursor.
* improved: the cursor now refreshes automatically after a click changes content beneath a stationary pointer, so effects update immediately on menus, tabs and similar controls.
* improved: reduced Chromium style work while using the press-dot drag cursor on pages that add or replace content.
* fixed: a magnetic target with a custom Element Scale no longer makes the cursor shrink again when it is pressed or another effect updates.

## 1.1.0 – August 17, 2026

* added: a refresh() method — a host that swaps content under a resting pointer (a lightbox changing slides) can ask the cursor to re-resolve what it is hovering.
* improved: the loading spinner now takes over through a sequenced scale swap — the circle shrinks away, the spinner grows in already spinning — instead of an abrupt cross-fade.
* improved: the lightbox cursor controls moved into their own Cursor Effects section beside Elementor's Lightbox settings.
* fixed: the cursor drew underneath the admin bar, popups and replacement lightboxes; it now draws above every overlay, the way the real pointer does.
* fixed: crossing into an embedded iframe (a video, a map) left the ring parked over the embed holding the last hover state; it now folds away and returns when the pointer resurfaces.
* fixed: an arrows-only drag pill kept the previous hover's text or icon visible inside the arrows.

## 1.0.4 – August 13, 2026

* improved: confirmed compatibility with WordPress 7.1.

## 1.0.3 – August 13, 2026

* added: an Element Scale setting under Magnetic — the magnetized element itself can now shrink or grow slightly while the cursor holds it.

## 1.0.2 – August 11, 2026

* improved: the no-cursor-follower class is no longer added on admin screens, where WordPress puts its own class on the same tag.
* improved: now requires WordPress 6.2 or newer.
* fixed: the no-cursor-follower class being dropped from the html tag when another plugin adds a class to it as well.

## 1.0.1 – August 11, 2026

* fixed: the cursor briefly jumping to a wrong position on the first magnetic hover after scrolling, when the target sits inside a fixed or sticky container such as a sticky header.

## 1.0.0 – August 11, 2026

Initial release.
