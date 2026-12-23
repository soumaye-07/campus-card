# CampusCard – Digital Student ID Dashboard

CampusCard is a React web application that demonstrates a digital student ID and a student dashboard. Students can view a sample ID card, QR code, profile details, emergency information, and campus-service shortcuts.

> **Project status:** Front-end demonstration. The current project does not use a backend or real authentication service. The sample university and student information are demo data.

## Features

- Digital student ID card with student name, ID, programme, and academic year
- QR code generated from the student ID and name
- Student profile editing with browser-side persistence
- Profile photo upload (image files up to 2 MB)
- Downloadable digital ID in SVG format
- Emergency contact and medical-information display
- Campus-service shortcut buttons for library, transit, and resources
- Light and dark theme toggle
- Responsive dashboard interface
- Profile and theme preferences saved in browser `localStorage`

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI components and state |
| JavaScript (ES modules) | Application logic |
| Vite 7 | Development server and build tooling |
| CSS | Styling and responsive layout |
| Lucide React | Icons |
| qrcode.react | QR code rendering |
| Browser localStorage | Local profile and theme persistence |

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/soumaye-07/campus-card.git
cd campus-card
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (Vite commonly uses `http://localhost:5173`).

### 4. Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## How It Works

- The dashboard starts with sample student profile data.
- Profile edits are saved in the browser's `localStorage`.
- The theme preference is also saved in `localStorage`.
- The QR code contains a value built from the student's ID and name; it is not connected to a server-side verification service.
- The Download ID action exports an SVG representation of the digital card.
- Login and registration forms are UI demonstrations. They do not validate credentials or create accounts on a backend.
- Campus-service shortcut buttons currently show demo notifications rather than connecting to live university services.

## Screenshots

Add screenshots captured from your running application to a `screenshots/` folder, then uncomment and update the image links below.

<!--
### Student Dashboard
![CampusCard dashboard](screenshots/dashboard.png)

### Dark Theme
![CampusCard dark theme](screenshots/dark-mode.png)

### Edit Profile
![CampusCard edit profile](screenshots/edit-profile.png)
-->

## Project Structure

The main application interface is implemented in `src/App.jsx`. The project also includes the Vite entry point, stylesheet, HTML entry page, and Vite configuration.

## Future Improvements

- Connect a backend API and database
- Implement secure authentication and role-based access
- Add server-side student ID and QR verification
- Build an administrator dashboard for student records
- Integrate real library and campus transport services
- Make ID validity dates configurable
- Add automated tests

## Demo Data and Security Notice

The default profile contains fictional demonstration information. Replace it with appropriate test data before presenting the project. Do not use real personal or medical information in this demo: browser `localStorage` is not secure storage, and the application currently has no authenticated access control.

The digital ID validity date is currently hardcoded in the application source and should be updated as part of further development.

## Author

**Soumaye Barnwal**

GitHub: [@soumaye-07](https://github.com/soumaye-07)

## Repository

[https://github.com/soumaye-07/campus-card](https://github.com/soumaye-07/campus-card)
