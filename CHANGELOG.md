# CHANGELOG - STUDENT FITNESS HUB

All notable changes, bug fixes, and feature enhancements for the Student Fitness Hub distribution release.

## [2.1.0] - Distribution Release & JARVIS Polish

### Fixed:
- **JARVIS Embed Infinite Loading**:
  - Eliminated strict iframe sandboxing restriction (`sandbox="..."`) that blocked Lovable SPA hydration, service workers, and cross-origin state synchronization.
  - Replaced `loading="lazy"` with `loading="eager"` on the iframe element to prevent browser rendering delays when hidden.
  - Added intelligent fallback loader UI with an auto-revealing "Retry Connection" button and "Open in New Tab" direct link if network connectivity is slow.
  - Added dedicated reload/retry button in the dock header.
  - Added pointer-events management on loader overlay so fallback buttons remain fully clickable.
- **Portability & Personal Path Removal**:
  - Rewrote `RUN.ps1` to search dynamically across system PATH, local `./php/` directory, and standard Windows directories (`C:\php`, `C:\tools\php`, `C:\xampp\php`, WAMP, and Laragon) without hardcoding personal user paths.
  - Added automatic port collision detection (tries 8080 through 8089) to prevent crashes when ports are busy.
  - Added clear, beginner-friendly instructions if PHP is missing.
- **Nutritional Consistency**:
  - Replaced generic food macro estimates with authoritative ICMR-NIN IFCT 2017 values across all 33 food items.
  - Added explicit measurement state tags (e.g., "Raw grain flour" vs "Cooked edible portion") to eliminate raw vs cooked confusion.
  - Added hostel availability ratings and typical serving sizes.
- **Supplements Section Safety**:
  - Expanded all 12 supplement guides with evidence, natural food alternatives, side effects, and age safety warnings.
  - Verified zero dosage prescriptions or stimulant recommendations for teenagers.

### Changed:
- **Project Structure**:
  - Cleaned up development artifacts, temporary python update scripts, and backup files (`.backup.js`, `.backup.css`) from the distribution copy.
  - Standardized documentation: README.md, REQUIREMENTS.txt, HOW_TO_RUN.txt, CHANGELOG.md, and TEST_REPORT.md.

---

## [2.0.0] - UI/UX Overhaul & Functional Expansions
- 19 comprehensive wellness sections implemented and integrated.
- 63 guided exercises mapped with local SVG and JPG imagery.
- 33 Indian foods integrated with diet filtering and local image fallbacks.
- Multi-day weekly workout and Indian diet planner with print support.
- Dashboard with 14-day interactive activity charts (Chart.js) and habit tracker.
- Original Lovable JARVIS AI integrated via custom cybernetic dock launcher.
