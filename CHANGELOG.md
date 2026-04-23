# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Event detail pages with routing
- Drivers tab and driver profile pages
- Drivers Portal page
- Live Race Night page
- Hero slideshow and atmospheric background visuals
- Neon electric blue dashboard theme
- Race finder by location
- Shared event data structure for homepage and event pages
- Live race data service layer for Pennsboro Speedway schedule, lineup, and timing aggregation
- Auto-refreshing live race data hook with 30-second polling
- Live status banner, driver lineup table, and race schedule panels for race-night data views

### Changed
- Updated hero image styling and cinematic overlays
- Improved glowing buttons, glass cards, and hover effects across the site
- Expanded homepage navigation to include Drivers Portal and Live Race Night access
- Reworked Drivers Portal to display live source-backed race and lineup data
- Rebuilt Live Race Night to support real-source schedule fallback and live timing states

### Fixed
- Removed broken Track Tracer / OpenCV white screen issue
- Improved fallback handling when no live Pennsboro race is active
- Reduced hardcoded driver portal placeholder content in favor of fetched race data

### Removed
- Removed TrackTracer feature

## Dev Notes
- Notes for future updates
- ideas
- bugs to revisit
- deployment notes
- Verify live source coverage when Pennsboro posts new season schedules or timing providers change
- Revisit MyRacePass and Race Monitor parsing if page structures shift
