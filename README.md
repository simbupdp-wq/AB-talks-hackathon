# ABTalks — 60-Day Coding Challenge

ABTalks is a 60-day coding challenge platform designed to help students build consistently, track progress, complete daily challenges, maintain streaks, and create visible proof of their work through GitHub and LinkedIn.

---

## Live Demo

🔗 **Live Application:** [https://ab-talks-hackathon-ten.vercel.app/](https://ab-talks-hackathon-ten.vercel.app/)

📦 **GitHub Repository:** [https://github.com/simbupdp-wq/AB-talks-hackathon.git](https://github.com/simbupdp-wq/AB-talks-hackathon.git)

🤖 **AI Prompt & Development Log:** [PROMPTS.md](./PROMPTS.md)

---

## Project Overview

ABTalks helps Indian college students complete a structured 60-day coding journey. The platform emphasizes building in public, establishing daily coding habits, and producing concrete proof of work.

The currently implemented product experience includes:
- **Landing Page (`/`)**: Product overview, hero section, 4-item statistics card, 60-day journey timeline, how-it-works workflow, why ABTalks benefits grid, today's challenge preview, and final CTA.
- **Student Dashboard (`/dashboard`)**: Student profile greeting, day streak counter, missed-day recovery banner, today's challenge card, overall progress bar, achievement badges grid, and student standing ranking.
- **Day 12 Challenge Experience (`/day/12`)**: Challenge task details, "What You'll Build" overview, goals checklist, learning resource links, and proof-of-work submission form (GitHub repo URL, commit URL, and LinkedIn post URL).
- **Responsive Mobile-First UI**: Designed primarily for mobile viewports (390px primary target, tested at 375px and 430px) and responsive across larger screens.

---

## Key Features

### 🚀 60-Day Coding Journey
A structured roadmap guiding students from environment setup to a complete proof of work.

### 📊 Student Dashboard
Overview of current streak, longest streak, overall completion percentage, achievements, and standing.

### 📝 Daily Challenge Experience
Detailed task breakdown with a goals checklist, resource links (MDN, video tutorials, code examples, practice problems), and proof-of-work form.

### 🏆 Progress & Achievements
Visual achievement badges (First Commit, 7-Day Streak, Comeback Kid, Double Digits) with earned and locked states.

### 🔗 GitHub & LinkedIn Proof Integration
Dedicated form for submitting GitHub repository links, commit URLs, and LinkedIn progress post URLs.

### 📱 Mobile-First Responsive Design
Built with mobile viewports (390px target) as top priority, delivering readable typography, flex/grid layouts, and zero horizontal page overflow.

---

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Landing Page (`/`) | Entry point introducing the 60-day challenge, stats, workflow, benefits, and Day 12 preview. |
| `/dashboard` | Student Dashboard (`/dashboard`) | Student overview featuring streak tracking, progress bar, achievements grid, and student standing. |
| `/day/12` | Day 12 Challenge (`/day/12`) | Detailed challenge page with task breakdown, goals checklist, resources, and proof submission form. |

---

## Design System

The application uses a single unified design system across all pages:
- **Typography:** Inter font family with consistent weight hierarchy and readable line heights.
- **Color Palette:** Deep purple (`#6C63FF`) primary, coral pink (`#FF6584`) accent, light lavender background (`#F0ECFF`), with pastel green, yellow, blue, pink, and purple tokens used for contextual cards and UI states.
- **Pastel Tokens:** `--pastel-green` (`#E8F5E9`), `--pastel-yellow` (`#FFF8E1`), `--pastel-blue` (`#E8F4FD`), `--pastel-pink` (`#FFE8EE`), `--pastel-purple` (`#EDE7F6`).
- **Cards & Spacing:** Uniform rounded corners (`16px`), soft shadows (`0 4px 16px rgba(108, 99, 255, 0.08)`), and standard mobile padding.
- **Header & Navigation:** Shared layout shell with the official ABTalks logo asset and active route navigation.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Routing:** [React Router DOM 7](https://reactrouter.com/)
- **Styling:** Vanilla CSS with CSS Custom Properties (Design Tokens)
- **Icons & Branding:** Inline SVG vector icons & custom brand image assets
- **Deployment:** [Vercel](https://vercel.com/)
- **Version Control:** Git & GitHub

---

## Project Structure

```
AB-talks-hackathon/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero-landing.png
│   │   ├── hero.png
│   │   ├── logo-abtalks.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── AchievementBadge/
│   │   ├── DayCard/
│   │   ├── Layout/
│   │   ├── ProgressBar/
│   │   ├── ProofSubmission/
│   │   └── StreakCounter/
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── DayChallenge/
│   │   └── Landing/
│   ├── styles/
│   │   └── tokens.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── PROMPTS.md
├── README.md
└── vite.config.js
```

---

## Running Locally

Follow these steps to run the project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/simbupdp-wq/AB-talks-hackathon.git
   cd AB-talks-hackathon
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173/`

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## AI Usage Log

For hackathon evaluation and build verification, the prompt log detailing the step-by-step AI-assisted development workflow is documented in [PROMPTS.md](./PROMPTS.md).
