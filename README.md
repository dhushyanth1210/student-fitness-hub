# Student Fitness Hub

A comprehensive, multi-page fitness and Indian nutrition platform designed for college students. Built as a single-page application using vanilla HTML, CSS, JavaScript and PHP.

## Features

### 🏋️ Exercise Library (63 exercises)
- Guided exercises with step-by-step instructions, breathing cues, common mistakes and safety tips
- Filter by level (beginner, intermediate, advanced), equipment and muscle group
- Local SVG and JPG exercise images
- Categories: Cardio, Strength, Muscle Building, Mobility, Body-Part Workouts

### 🥗 Food Library (33 Indian foods)
- ICMR-NIN IFCT 2017 nutritional data for every food item
- Protein per 100g and per typical serving
- Carbohydrates, fats, fibre and key micronutrients
- Raw vs cooked measurement clearly labelled
- Hostel mess availability ratings
- Expandable nutrition detail panels
- Search, category filters and diet chips (vegetarian / non-veg / budget)
- Local food images (`assets/images/foods/`) with Wikimedia Commons photo attribution links

### 💊 Supplements Guide (12 supplements)
- Beginner-friendly explanations with scientific evidence
- Benefits, limitations, possible side effects
- Natural food alternatives
- Age safety warnings (no dosage recommendations for minors)
- Myth vs Fact sections
- Categories: Protein products, Vitamins & minerals, Sports products, Products to avoid

### 📅 Planning & Tracking
- Weekly Workout Planner — assign exercises to days, load sample templates, track completion
- Indian Diet Planner — 7 plan styles (Balanced, Muscle-building, Active-day, Hostel-friendly, Quick, Vegetarian, Non-vegetarian) with 7-day schedule & print support
- Progress Tracker — log minutes, notes and optional body weight/energy, with Chart.js weekly minutes & weight trend charts
- Dashboard — KPI summary, 14-day activity chart, upcoming sessions, saved meals and Daily Student Wellness Check-In (4 daily habits)

### 🛡️ Additional Sections
- BMI Calculator (with Asian Indian cut-offs and under-18 guidance)
- User Registration, Login & Profile / Settings (export JSON & reset data)
- About & Sources
- Contact & Feedback (stored locally in browser `localStorage`)

### 🤖 J.A.R.V.I.S. AI Assistant
- Original live Lovable application embedded via holographic dock launcher
- Features: Talk Mode, Food Lens, Voice, File Attachments, Image Creation
- Cloud-hosted at https://mindful-sidekick.lovable.app/
- Requires internet connection for AI features

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | HTML5, CSS3 (vanilla), JavaScript (ES6+) |
| Server | Optional PHP 8.x built-in server (`index.php` requires `index.html`) or any static HTTP server |
| Charts | Chart.js 4.4.1 (CDN, with non-destructive offline fallback) |
| Fonts | Plus Jakarta Sans, Space Grotesk (Google Fonts CDN) |
| AI Assistant | Lovable app (`https://mindful-sidekick.lovable.app/`, iframe embed — requires internet) |
| Data Storage | Browser `localStorage` (client-side demo only, not a server database) |

## Project Structure

```
Student-Fitness-Hub-Final/
├── index.html              # Main SPA (all 19 page sections)
├── index.php               # PHP entry point (requires index.html)
├── RUN.ps1                 # Portable launcher script
├── assets/
│   ├── css/style.css       # All styles (~1600 lines)
│   ├── js/script.js        # All logic (~700 lines, ~124KB)
│   └── images/
│       ├── brand_logo.png  # Brand logo
│       ├── exercises/      # 242 exercise images (SVG + JPG)
│       └── foods/          # 191 food images (SVG + JPG + WebP)
├── jarvis-embed/
│   ├── jarvis-embed.css    # JARVIS launcher styles
│   └── jarvis-embed.js     # JARVIS embed logic
├── README.md
├── REQUIREMENTS.txt
├── HOW_TO_RUN.txt
├── CHANGELOG.md
└── TEST_REPORT.md
```

## Quick Start

1. Ensure PHP 8.x is installed (see REQUIREMENTS.txt)
2. Right-click `RUN.ps1` → "Run with PowerShell"
3. The browser opens automatically at http://127.0.0.1:8080

See HOW_TO_RUN.txt for detailed instructions.

## Data Sources

- **Nutrition data**: ICMR-NIN Indian Food Composition Tables (IFCT) 2017
- **Dietary guidelines**: ICMR-NIN Dietary Guidelines for Indians 2024
- **BMI cut-offs**: Asian Indian population standards

## Safety & Ethics

- No supplement dosage recommendations
- No supplement promotion to minors
- No appearance-based comparisons or body shaming
- Educational, evidence-based information only
- Clear disclaimers on all health-related content
- Age-appropriate safety warnings throughout

## Browser Support

- Google Chrome 90+ (recommended)
- Mozilla Firefox 88+
- Microsoft Edge 90+
- Safari 14+

## Licence

Educational project. All exercise and food images are either original SVGs or sourced from Wikimedia Commons with attribution links.
