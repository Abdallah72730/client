# Dynamic Chart Generator — React + Express + Google Charts API

A full-stack data visualisation application where users configure and generate custom **pie charts** and **bar charts** on demand. The React frontend collects user input, sends it to an Express.js backend, which processes the request and returns a rendered chart using the **Google Charts API**.

Users control everything — number of sectors or bars, labels, colours, legend position, and data values — and the chart updates dynamically based on their input.

---

## What It Does

- Choose between **pie chart** or **bar chart** output
- Configure the number of data segments / bars dynamically
- Set custom **labels** for each segment or bar
- Choose **colours** per segment or bar
- Control **legend** display and positioning
- Input **data values** that drive the chart proportions
- Chart renders in real time based on submitted configuration
- Client-server architecture — React frontend communicates with Express backend via HTTP requests

---

## Architecture

```
┌─────────────────────┐         HTTP Request          ┌──────────────────────┐
│                     │  ──────────────────────────►  │                      │
│   React Frontend    │     (chart config payload)     │   Express.js Server  │
│   (client/)         │                               │   (backend)          │
│                     │  ◄──────────────────────────  │                      │
└─────────────────────┘     (chart data response)      └──────────────────────┘
                                                                  │
                                                                  ▼
                                                       Google Charts API
```

The frontend handles user input and UI state. The Express server receives the configuration, validates and formats the data, and interfaces with Google Charts to produce the output. The two layers are fully separated — the React app has no direct dependency on the charting library.

---

## Project Structure (Frontend — this repo)

```
client/
├── src/
│   ├── App.js              # Root component — manages chart config state
│   ├── components/         # UI components — form inputs, colour pickers, chart display
│   └── index.js            # React entry point
├── public/                 # Static assets
├── package.json            # Dependencies
└── .gitignore
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Create React App) |
| Backend | Express.js (Node.js) |
| Charting | Google Charts API |
| Communication | HTTP (fetch / REST) |
| Styling | CSS |

---

## Features in Detail

**Dynamic segment/bar count** — the form updates reactively as the user changes the number of data points, adding or removing input fields without a page reload.

**Per-segment customisation** — each individual bar or pie slice gets its own label, colour, and value field. Inputs are validated before the request is sent.

**Google Charts API integration** — chart configuration is built programmatically and passed to the Google Charts renderer, producing clean, standards-compliant SVG chart output.

**Client-server separation** — the React frontend only handles UI state and user interaction. All chart logic and API communication is handled server-side in Express, keeping the frontend clean and reusable.

---

## How to Run

### Prerequisites
- Node.js 16+
- The Express backend server running (see backend repo)

### Frontend Setup

```bash
# Clone this repo
git clone https://github.com/Abdallah72730/client.git
cd client

# Install dependencies
npm install

# Start the React dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> Make sure the Express backend is running before using the chart generation features.

---

## What I Learned

- Building a React app that communicates with a custom Express.js backend via HTTP
- Integrating a third-party charting API (Google Charts) and configuring it programmatically
- Managing dynamic form state in React — adding/removing fields based on user input
- Designing a clean client-server separation where UI logic and data logic live in different layers
- Handling user-driven configuration and translating it into a structured API request

---

## Author

**Abdallah Najmudin Syed** — Computer Programming Student, Red Deer Polytechnic  
