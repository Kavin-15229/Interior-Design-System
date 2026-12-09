# Interior Design System (StudioCraft / Innova Interiors)

A full-stack Interior Design Studio Management Web Application built with a zero-dependency **Java 11** backend (`com.sun.net.httpserver.HttpServer`) and a responsive **HTML5, CSS3, and Vanilla JavaScript** frontend. The system streamlines client management, interior project tracking, design catalog browsing, budget estimation, payment tracking, and live financial reporting.

---

## Key Features

- **Dashboard Overview (`dashboard.html`):** Real-time studio metrics, active project summaries, and quick navigation across modules.
- **Client Directory (`clients.html`):** Add, view, and manage client contact profiles with persistent backend storage.
- **Project Management (`projects.html`):** Create and track interior design projects across room types (Living Room, Modular Kitchen, Master Bedroom, Private Corporate Office), design packages, project statuses, and estimated budgets.
- **Design Catalog & Details (`designs.html`, `design-detail.html`):** Curated showcase of interior design packages and architectural concepts with high-resolution imagery.
- **Budget Estimator (`budget.html`):** Interactive frontend cost calculator for planning project allocations.
- **Payments & Billing (`payments.html`):** Track client transactions and project payment statuses synced with the backend API.
- **Live Reports (`reports.html`):** Real-time financial and operational summaries pulled directly from the Java API.
- **Theme Engine & Auth (`login.html`, `register.html`, `common.js`):** Built-in Light/Dark theme switching and local administrator workspace profile management.

---

## Tech Stack

- **Backend:** Java 11 (`com.sun.net.httpserver.HttpServer`), File-based serialization/persistence (`data/`)
- **Build & Tooling:** Apache Maven (`pom.xml`) & Windows Batch runner (`run.bat`)
- **Frontend:** Semantic HTML5, Custom CSS3 (`style.css` with Light/Dark mode variables), Vanilla JavaScript (ES6+ Fetch API)

---

## Project Structure

```text
Interior Design System/
├── src/
│   └── com/studiosystem/
│       ├── MainApp.java              # Embedded HTTP server & REST API endpoints (Port 8000)
│       ├── controller/               # Legacy Servlet controllers (ClientServlet, ProjectServlet)
│       ├── dao/                      # Thread-safe Data Access Objects (ClientDAO, ProjectDAO)
│       └── model/                    # Domain models (Client, Project, DesignPackage)
├── data/                             # Auto-generated persistent data storage (.ser files)
├── target/                           # Compiled Java bytecode (.class files)
├── index.html                        # Landing page
├── login.html / register.html        # Admin authentication views
├── dashboard.html / dashboard.js     # Studio overview dashboard
├── clients.html / clients.js         # Client management UI & logic
├── projects.html / project.js        # Project allocation UI & logic
├── designs.html / design-detail.html # Design package catalog & details
├── budget.html / budget.js           # Interactive budget calculator
├── payments.html / payments.js       # Payment tracking UI & logic
├── reports.html / reports.js         # Live studio analytics & reports
├── auth.js / common.js               # Shared API config, theme engine & session utilities
├── style.css                         # Global stylesheet
├── pom.xml                           # Maven project configuration
└── run.bat                           # One-click Windows compile & run script
