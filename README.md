# Work Hours & Salary Tracker

[Live Demo](https://aviushka.github.io/work-hours/) · [Source Code](https://github.com/Aviushka/work-hours) · Version 3.5

A mobile-first web application for tracking attendance and estimating monthly salary. I built this personal project to replace manual time tracking and simplify configurable payroll calculations.

The interface is in Hebrew (RTL), and the application can be used from a mobile browser or added to the home screen as a Progressive Web App (PWA).

## Features

- Clock in and out and edit daily attendance, including multiple sessions per day.
- Track daily and monthly work hours.
- Configure work schedules, hourly or salaried employment, overtime rules, and payroll components.
- Calculate salary estimates based on recorded hours, overtime, and configurable deductions.
- View monthly summaries and attendance history.
- Export and restore local data using JSON backups.

## Technical highlights

- **Payroll calculation logic:** combines configurable employment rules, overtime thresholds, work-hour entries, and salary components.
- **Attendance handling:** excludes incomplete current or future attendance records from monthly calculations.
- **Mobile-first experience:** responsive layouts and RTL support for iPhone and desktop browsers.
- **Local-first design:** attendance and payroll data are stored in the browser. No account or backend is required.
- **Installable web app:** a web app manifest, application icons, and service worker support the PWA experience.

## Technology stack

HTML · CSS · Vanilla JavaScript · Browser storage · PWA · Git/GitHub · GitHub Pages

## Run the project

Open the [live application](https://aviushka.github.io/work-hours/) or serve the repository's files from a local HTTP server.

On iPhone, open the site in Safari and use **Share → Add to Home Screen** to install it.

Configure your work schedule and pay settings before entering attendance. Export backups regularly; browser data is local to the device and site. Never commit personal attendance records or backups to a public repository.

## Development approach

The project was developed iteratively with AI-assisted coding. I defined the payroll requirements, reviewed application behavior, refined edge cases, and iterated on the user interface and features through successive releases.

Version 3.5 adds support for hourly employees, improves payroll settings, and fixes the handling of incomplete attendance records.

## Scope

This is a personal salary estimation tool, not payroll or accounting software. Calculations depend on the rules entered by the user.
