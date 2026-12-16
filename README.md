# Stride

A full-time job search dashboard built with React, TypeScript and Vite. Track applications, interviews, contacts, follow-ups and offers in one place. Filter by role or status and check new listings against previously saved positions and links.

## Run locally

Use Node.js 24 and npm. From the project folder, run

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to generate a static site in `dist/` and `npm run preview` to check the build.

## Using the tracker

Dark mode is the default. The header switch remembers your preference. Sample records disappear when you add your first application. The start date and salary are editable per position. Duplicate warnings allow separate openings with the same title. Internship checks rely on keywords in titles and URLs.

## Storage and privacy

This standalone edition stores entries in the current browser's local storage. It has no access to the hosted Stride database. Changing browsers, devices or site addresses gives you a different list. Clearing site data removes your entries. Use fictional data for public demonstrations and screenshots.

## Workspace guide

- **Dashboard** shows the current Monday–Sunday application goal, streak, daily checklist, overdue tasks and roles with no recent contact. Adjust the defaults under Edit goals.
- **Applications** supports a searchable list and a draggable board. Use the stage selector on touch devices. Changing a saved role to Applied schedules a follow-up unless one already exists. Mark follow-ups done in Schedule. Import/export uses CSV or XLSX with the headers from an export. Imports skip likely duplicates and internships. Dates should use YYYY-MM-DD.
- **Schedule** exports dated tasks as an iCalendar snapshot with alarms. Changes require a fresh export. Calendar alerts depend on the calendar client.
- **Contacts** uses the contact, referral and conversation fields attached to each role.
- **Studio** accepts pasted text, TXT, DOCX or text-based PDF files. Enter a posting and resume first, then edit either draft. Local matching measures keyword coverage. Rules prioritize matching bullet points within consecutive groups and suggest material for a cover letter. Verify extracted text, company names and claims before submitting. The optional AI actions use the browser LanguageModel API when available. Copy ChatGPT prompt offers a manual alternative. Review personal information before sharing prompts. Save drafts before navigating away. The last five previous draft pairs can be restored.
- **Insights** reports application activity, historical funnel conversions and first-response times. Record dates and version names for accurate comparisons.
- **Offers** compares annual salaries, assumed deductions and estimated costs per location. Enter your own figures. No live tax or cost-of-living feeds are used.

## Technical notes

The UI uses React, TypeScript and Lucide. ExcelJS handles spreadsheets, PDF.js extracts PDF text, and Mammoth extracts Word text. Large file readers load on demand. The app needs a secure context such as localhost or HTTPS. Browser storage is limited. Export application metadata and download drafts separately for backup. Start with an isolated browser profile for demos.
