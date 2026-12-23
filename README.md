# Stride | Career Analytics Platform

**A personal job search dashboard that brings application tracking, career analytics, and resume tailoring into one workspace.**

[**Launch the live demo →**](https://motbottt.github.io/stride-job-tracker/)

![Stride dashboard with application status, weekly goals, and upcoming follow-ups](docs/images/stride-dashboard.jpg)

*Demo screenshots use fictional sample applications and resumes.*

## Why I built Stride

As a Data Science and Economics student preparing for my full-time job search, I wanted a better way to manage applications, interviews, networking, and follow-ups than juggling spreadsheets and notes.

Stride combines a structured application pipeline with analytics to help answer two questions: **What should I do next, and how is my job search progressing?**

## Features

| Workspace | What it does |
| --- | --- |
| **Dashboard** | Tracks weekly application goals, activity streaks, overdue tasks, and next actions. |
| **Applications** | Organizes roles in a searchable list or drag-and-drop Kanban board; parses pasted job postings and flags likely duplicates and internships. |
| **Insights** | Measures application-to-interview and interview-to-offer conversion, application activity, and response times. |
| **Studio** | Imports PDF, DOCX, or plain-text resumes; compares job-description keywords and helps tailor resumes and cover letters. |
| **Schedule & Contacts** | Schedules follow-ups, organizes networking notes, and exports reminders to an iCalendar file. |
| **Offers** | Compares annual compensation, estimated deductions, and user-entered location costs. |
| **Data portability** | Imports and exports application records in CSV and XLSX formats. |

## A closer look

### Application funnel analytics

![Stride Insights with conversion metrics, application funnel, and activity history](docs/images/stride-insights.jpg)

See where applications are progressing, compare conversion by role, and identify opportunities to improve the search.

### Resume & cover letter studio

![Stride Studio with sample resume, tailored draft, and keyword coverage](docs/images/stride-studio.jpg)

Compare a resume against a job description, identify missing keywords, and review suggested edits. Local rules support resume tailoring; compatible browsers can optionally use the on-device LanguageModel API. Keyword coverage is a descriptive metric, not a prediction of hiring success.

## Technical stack

| Technology | Purpose |
| --- | --- |
| React & TypeScript | Component-based user interface and typed application logic |
| Vite | Front-end build and development tooling |
| Lucide | Interface icons |
| ExcelJS | CSV/XLSX import and export |
| PDF.js & Mammoth | PDF and Word document text extraction |
| Browser local storage | Client-side application and draft persistence |
| GitHub Actions & Pages | Automated static-site deployment |

**Design decisions:** File readers load on demand, personal entries remain in the current browser, and the core workflow works without an AI service. Optional AI features require a compatible browser.

## Getting started

Use Node.js 24 and npm:

```bash
git clone https://github.com/motbottt/stride-job-tracker.git
cd stride-job-tracker
npm install
npm run dev
```

Open the local URL printed by Vite. To build and preview the production bundle:

```bash
npm run build
npm run preview
```

## How to use

1. Explore the sample data or add your first application to clear the examples.
2. Paste job postings or enter application details, then organize them by stage.
3. Mark a role as Applied to schedule a follow-up unless one already exists.
4. Use Insights to see trends and Studio to tailor application materials.
5. Export application records and drafts separately for backup.

## Privacy & limitations

- This standalone edition stores entries in the current browser and does not access the hosted Stride database. Changing browsers, devices, site addresses, or clearing browser storage can remove access to locally saved records.
- Duplicate and internship checks are heuristic. Verify every listing and application before submitting.
- Studio supports text-based PDFs, DOCX, TXT, and pasted text; review extracted content and all suggestions. AI actions are optional; review personal information before sharing prompts.
- Calendar exports are snapshots with alarms, not a live sync. Re-export when the schedule changes.
- Offer comparisons use your assumptions rather than live tax or cost-of-living feeds.
- Use fictional data for public demonstrations, and export your records and drafts regularly.

## Author

**Anton Motiashov** · Data Science & Economics, University of Wisconsin–Madison

[GitHub](https://github.com/motbottt) · [LinkedIn](https://www.linkedin.com/in/amotiashov/)
