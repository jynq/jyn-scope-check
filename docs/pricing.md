# How the hours were set

Hours are for one experienced developer working alone, including tests and accessibility. They are estimates calibrated against public data from December 2026, not measurements. Replace them with real numbers from finished projects when those are available.

## Reference points

| Source                                                                                                  | What it says                                                                                                      | How it was used                                                     |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| [Task breakdown on HackMD](https://hackmd.io/@poode/S1mmNCOER)                                          | Sign-in: 2 days frontend, 2 days backend, 1 day integration. Payments: 4 + 2 + 2 days                             | Ratio of frontend to backend work, minimum for sign-in and payments |
| [cenauslug.pl, web apps](https://cenauslug.pl/firma-i-biuro/tworzenie-aplikacji-webowych)               | A simple MVP takes 250–500 hours                                                                                  | Check of the whole project with a backend                           |
| [cenauslug.pl, software guide](https://cenauslug.pl/przewodnik/tworzenie-oprogramowania-i-aplikacji)    | PLN 110–240 an hour; database design PLN 4,500; REST API for a booking system PLN 22,000; UX/UI mockups PLN 6,000 | Backend groundwork, booking backend, missing design                 |
| [cenauslug.pl, websites guide](https://cenauslug.pl/przewodnik/tworzenie-stron-i-sklepow-internetowych) | Business website up to 5 pages PLN 5,000–7,000; WCAG audit from PLN 2,500                                         | Question about the number of pages, audit minimum                   |
| [techsy.io calculator](https://techsy.io/pl/resources/tools/web-app-cost-calculator)                    | 40–80 hours for each external integration                                                                         | Integrations, frontend and backend together                         |

Agency figures were treated as an upper bound, because they include project management and separate testers.

## Backend

| Choice                     | Hours                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------- |
| It already exists          | 0                                                                                       |
| Someone else will build it | 16–32: test data, API agreements, later integration                                     |
| I need a simple one        | 24–40 for the database, environment and backups, plus the backend hours of each feature |
| Not decided                | raises only the top of the range                                                        |

A business website has no backend cost.

Building the backend is an experimental service: a simple database and API, made with the help of AI. A feature that needs more than 16 backend hours is flagged as beyond a simple backend, and has to be confirmed before starting.

## Every new app and website

- New application setup: 30–56 h, plus 40 h when there is no visual design
- Groundwork: 8–16 h

## Features and services

| Item                            | Frontend, h | Backend, h |
| ------------------------------- | ----------- | ---------- |
| Data list                       | 16–28       | 14–26      |
| Filtering                       | 8–14        | 4–8        |
| Search                          | 8–16        | 6–14       |
| File export                     | 5–10        | 4–10       |
| Roles and permissions           | 24–40       | 20–36      |
| Sign-in                         | 14–24       | 16–28      |
| Form                            | 8–16        | 4–8        |
| File upload                     | 10–18       | 8–16       |
| Payments                        | 28–46       | 24–40      |
| Charts and reports              | 18–34       | 12–24      |
| Booking                         | 32–54       | 28–48      |
| Notifications                   | 8–14        | 10–18      |
| Live updates                    | 24–44       | 24–40      |
| Business website                | 22–40       | –          |
| Blog and news                   | 16–28       | 8–16       |
| Language versions               | 8–16        | 2–6        |
| Map                             | 12–22       | 4–10       |
| User profile                    | 10–18       | 6–12       |
| AI features                     | 24–44       | 20–36      |
| Data import                     | 14–26       | 10–20      |
| Task board                      | 24–40       | 10–18      |
| Change history                  | 8–14        | 8–16       |
| Two-step sign-in                | 8–14        | 8–14       |
| Teams and invitations           | 16–28       | 14–24      |
| Subscriptions                   | 26–44       | 24–40      |
| Invoices and PDF                | 14–26       | 16–30      |
| Discount codes                  | 8–14        | 8–14       |
| Reviews and ratings             | 10–18       | 8–14       |
| Newsletter                      | 4–8         | 3–6        |
| Photo gallery                   | 8–14        | 2–6        |
| Offline mode                    | 24–44       | 6–14       |
| Integration with another system | 24–48       | 20–40      |
| Analytics and consent           | 6–12        | –          |
| Order tracking                  | 12–22       | 10–20      |
| Product configurator            | 32–60       | 12–24      |
| Quote requests                  | 14–26       | 10–18      |
| Favourites and comparison       | 10–20       | 4–10       |
| Figma to code                   | 16–40       | –          |
| Component library               | 30–60       | –          |
| Frontend modernisation          | 40–120      | –          |
| End-to-end tests                | 16–40       | –          |
| WCAG accessibility audit        | 25–60       | –          |
| Speed audit                     | 10–24       | –          |
| Technical SEO                   | 8–20        | –          |
| Site migration                  | 12–30       | –          |
| Code review                     | 8–20        | –          |
| Hosting, domain and deployment  | 4–10        | –          |
| Training and manual             | 4–10        | –          |
| Post-launch care, 3 months      | 12–30       | –          |
