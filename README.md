# FrameHouse

FrameHouse is a high-density streaming and creator cinema platform engineered for zero-lag media discovery, smooth horizontal browsing, and distraction-free viewing across desktop and mobile viewports.

## Overview

A frontend practice project exploring a cinema-dark streaming interface, curated media rails, and a conversion-focused landing experience, built with strict visual restraint and a mobile-first responsive architecture.

## Built With

- Pure Semantic HTML5
- Modern CSS3 (CSS Grid, Flexbox, Custom Properties `:root`, `clamp()` fluid typography, `scroll-snap-type`, and hardware-accelerated CSS transitions)
- Minimal Vanilla JavaScript (rail scroll buttons only, zero external frameworks or heavy libraries)

## Features

- Atmospheric Hero Banner with quiet, high-contrast top navigation (`Home`, `Originals`, `Documentaries`, `Short Films`, `My List`), a full-width 4K HDR premiere showcase ("Beyond the Horizon"), a subtle bottom vignette fade for effortless text legibility, and high-contrast primary/secondary action buttons (`▶ Watch Premiere` and `+ Add to Watchlist`)
- Multi-row horizontal media catalog rails (`Trending Originals`, `Critically Acclaimed Documentaries`, `Award-Winning Short Films`) built with CSS Flexbox and smooth touch-swipe (`overflow-x: auto`, `scroll-snap-type: x mandatory`), preventing page-wide horizontal overflow on `375px` mobile viewports
- Pure-CSS card hover states with hardware-accelerated `transform: scale()` elevation, subtle `1px` borders that shift to cinema amber, and crisp title overlays over gradient-backed thumbnails, engineered without layout shift
- Mobile-first responsive breakpoints with adaptive tile sizing from `375px` mobile through tablet, laptop (`1280px`), and wide desktop viewports, touch-friendly card spacing, and a horizontally scrollable mobile navigation
- Minimalist cinema footer with a clean multi-column link grid and a `© 2026 FrameHouse Media Inc.` legal line, designed with generous vertical breathing room
- Strict cinema-dark visual restraint (`#0A0A0C` / `#141417`) with a Cinema Amber accent (`#F59E0B`), standardized 8pt spacing tokens, high-contrast typographic hierarchy, `prefers-reduced-motion` support, and zero Cumulative Layout Shift through explicit image dimensions and fixed `16 / 9` tile ratios

## Project Purpose

Created to improve my HTML/CSS skills and understand the implementation of modern streaming website interfaces, with a focus on visual hierarchy, horizontal content browsing, and responsive design.

## Screenshots

![FrameHouse UI Hero-section](assets/hero-section.png)
![FrameHouse UI Catalog Rails](assets/detail.png)

## Live Demo

[View Live Website](https://shezan-ali.github.io/FrameHouse/)

## Disclaimer

This is an independent practice project and is not a real streaming service. All titles are fictional, and thumbnail photography is sourced from Unsplash.
