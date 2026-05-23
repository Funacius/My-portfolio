# Thai.Portfolio

A modern software engineer portfolio for Bui Quoc Thai, built to present project work, engineering strengths, skills, and contact information in a recruiter-friendly format.

## Overview

This portfolio focuses on a clean dark interface, minimal motion, and engineering-oriented content. It highlights Thai's background as a HCMUT student, full-stack and backend project experience, database thinking, and readiness for internship opportunities from June 2026.

## Built With

- Next.js 16
- React 19
- Tailwind CSS 4
- Framer Motion
- TypeScript

## Main Sections

- Hero with a code-style engineer profile card
- About section with recruiter-focused strength cards
- Featured Projects
- Grouped Skills
- Experience
- Architecture Thinking
- Contact

## Featured Projects

- Smart Irrigation System / YoloFarm: full-stack agriculture platform work involving React dashboards, API integration, IoT data flows, MQTT, MongoDB, and Express.
- Task Management Database System: database-centered task management project with frontend implementation, schema-oriented workflows, labels, checklists, custom fields, and activity feeds.
- IRMS: enterprise information and HR management system with RESTful APIs, payroll, attendance, performance modules, and centralized operational data.

Additional technical builds include Aim Trainer and Cutting Stock Optimization.

## Notable Features

- Responsive dark theme with modern engineering aesthetic
- Framer Motion section reveals and card animations
- Grouped skill cards for faster recruiter scanning
- Header profile menu for email, phone, LinkedIn, and GitHub
- Copy-to-clipboard contact buttons for email and phone
- Animated contact copy feedback where the value moves up, `Copied` appears, then the value returns from below
- Offline-friendly build using system fonts instead of remote font fetching

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Production Build

Create an optimized production build:

```bash
npm run build
```

## Project Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
public/
package.json
package-lock.json
README.md
```

## Notes

This is a Next.js project, so no Python `requirements.txt` file is needed. All required packages are managed through `package.json` and `package-lock.json`.
