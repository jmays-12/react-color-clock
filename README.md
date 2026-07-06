# Digital Clock

A simple live-updating digital clock built with React and Vite. Displays the current time (hour/minute/second, AM/PM, timezone offset) and date, styled with a minimalistic card design that updates dynamically.

## Features

- Real-time clock that updates every second
- 12-hour time format with AM/PM indicator
- Timezone offset display (e.g. GMT-5)
- Full date display (weekday, month, day, year)
- Responsive layout that scales across screen sizes
- Easily modifiable theming with CSS variables

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes bundled with Node.js)

## Setup and Installation

1. **Clone or download this repository**

   ```
   git clone <your-repo-url>
   cd <your-project-folder>
   ```

2. **Install dependencies**

   This installs React, Vite, and `date-fns` (used for time/date formatting):

   ```
   npm install
   ```

3. **Run the development server**

   ```
   npm run dev
   ```

4. Open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser to view the clock.

## Building for Production

To generate an optimized production build:

```
npm run build
```

The output will be in the `dist/` folder, which you can preview locally with:

```
npm run preview
```

## Project Structure

```
├── src/
│   ├── Clock.jsx      # Clock component: state, timer logic, and time/date display
│   ├── App.jsx         # Root component that renders the heading and Clock
│   ├── main.jsx        # Entry point that mounts App to the DOM
│   └── index.css       # All styling, including CSS variables and dark mode
├── index.html
├── package.json
└── README.md
```

## Screenshots

### Light mode

![Digital clock web app](screenshots/color-clock.png)

> Add your screenshots to a `screenshots/` folder in the project root, named `clock-light.png` and `clock-dark.png` (or update the paths above to match your filenames).

## Built With

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [date-fns](https://date-fns.org/) — lightweight date formatting library
