# 🗳️ चुनाव Yatra

**Democratic Journey, Redefined.**

चुनाव Yatra (Chunaav Yatra) is a modern, high-performance civic engagement platform designed to empower voters with real-time information, AI-powered assistance, and a seamless roadmap to participation. Built with a focus on premium aesthetics and user accessibility.

---

## ✨ Key Features

- **📊 Dynamic Dashboard**: A personalized command center for your civic status, next election countdown, and action checklists.
- **🛣️ Election Roadmap**: Interactive timeline tracking critical milestones from registration to decision day.
- **📍 Smart Map**: Locate your nearest polling station with real-time wait times and navigation.
- **🤖 चुनाव Assistant**: AI-powered conversational interface to help you navigate registration and policy manifestos.
- **🛡️ Secure Verification**: Integrated age and identity verification protocols for trusted participation.
- **📜 Manifesto Explorer**: Compare political platforms and visions side-by-side with intuitive categorization.

---

## 🎨 Design Philosophy

- **Glassmorphism**: A sleek, frosted-glass aesthetic for a premium feel.
- **Micro-animations**: Smooth transitions powered by `motion` for an interactive experience.
- **Responsive Design**: Optimized for all devices, from mobile to desktop.
- **Vibrant Palette**: Sophisticated HSL colors ensuring clarity and visual appeal.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/logic1391/Chunaav-Yatra.git
   cd Chunaav-Yatra
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

   Set `GEMINI_API_KEY` to enable AI answers in the assistant. Without it the app still works and the assistant falls back to built-in answers.

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Express server (`server.ts`) with Vite middleware and the `/api` routes |
| `npm run dev:client` | Vite only (no API; the assistant runs in offline mode) |
| `npm run build` | Production build into `dist/` |
| `npm start` | Serve `dist/` plus the API in production mode |
| `npm run lint` | Type-check with `tsc --noEmit` |

### Architecture

- `server.ts`: Express. `GET /api/health` reports whether AI is configured; `POST /api/chat` streams Gemini replies. The Gemini key stays on the server (input length limits and a per-IP rate limit included).
- `src/pages/`: one file per screen (onboarding, dashboard, roadmap, guide, map, manifestos, profile, assistant + voice).
- `src/lib/store.tsx`: profile, checklist and settings, saved in the browser's localStorage only. There are no server accounts.
- `src/data/sample.ts`: illustrative data, see below.

### About the data

चुनाव Yatra is an informational demo and is not affiliated with the Election Commission of India. The parties in the Manifesto Explorer are **fictional**, the polling stations and wait times on the map are **simulated**, and the roadmap dates are **estimated** from the polling date you set in your profile. Each of these is labelled in the UI. For real information use [voters.eci.gov.in](https://voters.eci.gov.in), [electoralsearch.eci.gov.in](https://electoralsearch.eci.gov.in) or the voter helpline 1950.

---

## 🛠️ Tech Stack

- **Core**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4.0
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **Routing**: React Router 7
- **Bundler**: Vite
- **Server**: Express + `@google/genai` (Gemini)

---

## 📄 License

This project is licensed under the Apache-2.0 License.

---

<div align="center">
  <p>Developed with ❤️ for a stronger democracy.</p>
</div>
