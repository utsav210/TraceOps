# TraceOps - Digital Arrest Detection System

A professional AI-powered cyber crime detection platform specializing in Digital Arrest scam detection. The platform allows users to upload suspicious files (audio, video, PDF, image) and receive an AI-generated forensic analysis report with threat assessment and mitigation steps.

## Features

- 🔍 **Multi-format Analysis**: Supports audio, video, PDF, and image files
- 🌐 **Multi-language Support**: Available in English, Hindi (हिंदी), and Gujarati (ગુજરાતી)
- 🎨 **Modern UI**: Dark theme with glassmorphism effects and smooth animations
- 📊 **Detailed Reports**: Comprehensive forensic analysis with threat scoring
- 🛡️ **Threat Detection**: Identifies impersonation, coercion tactics, and scam patterns
- 📄 **PDF Export**: Download professional forensic reports

## Tech Stack

- **Frontend**: React.js + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Internationalization**: i18next
- **Routing**: React Router DOM

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── UploadZone.jsx
│   ├── AnalysisOptions.jsx
│   └── ResultsDashboard.jsx
├── pages/               # Page components
│   ├── LandingPage.jsx
│   ├── Dashboard.jsx
│   └── ReportViewer.jsx
├── i18n/                # Internationalization
│   ├── config.js
│   └── locales/
│       ├── en.json
│       ├── hi.json
│       └── gu.json
├── App.jsx              # Main app component with routing
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Language Support

The application supports three languages:
- **English (EN)**: Default language
- **Hindi (हिंदी)**: Full translation available
- **Gujarati (ગુજરાતી)**: Full translation available

Switch languages using the language selector in the navbar.

## Features Overview

### Landing Page
- Hero section with animated background
- Statistics counter animations
- How It Works section
- File type support information
- Footer with links and disclaimer

### Dashboard
- File upload with drag & drop support
- Analysis options configuration
- Real-time processing status
- Comprehensive results dashboard with:
  - Threat score gauge
  - Quick statistics
  - Tabbed report sections:
    - Executive Summary
    - Detailed Evidence
    - Mitigation Steps
    - Forensic Report

### Report Viewer
- Full PDF-style report preview
- Download and share options
- Professional formatting for law enforcement

## Design System

### Colors
- **Primary**: #00C8FF (Cyan-blue)
- **Danger**: #FF4D6D (Red)
- **Safe**: #00FF9F (Green)
- **Warning**: #FFB830 (Orange)
- **Background**: #050810 (Deep dark)

### Fonts
- **Headings**: Bebas Neue
- **Body**: DM Sans
- **Monospace**: Share Tech Mono

## Notes

- This is a static frontend implementation
- Backend integration can be added for actual AI analysis
- File uploads are currently handled client-side
- Analysis results are simulated for demonstration

## License

MIT License
