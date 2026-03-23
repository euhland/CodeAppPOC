# CodeAppPOC

Proof of concept for building a Power Apps code app with React, TypeScript, and Vite.

## Repository Layout

The runnable app lives in `my-app/`.

## Prerequisites

Install these before starting:

- Git
- Node.js `20.19.0+` or `22.12.0+`
- npm

This project was validated locally with Node `v25.6.1` and npm `11.9.0`.

## Clone And Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/euhland/CodeAppPOC.git
   ```

2. Move into the repository:

   ```bash
   cd CodeAppPOC
   ```

3. Move into the app directory:

   ```bash
   cd my-app
   ```

4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local app URL shown in the terminal.

   Vite normally starts on `http://localhost:5173/`, but it will automatically choose another port if that one is already in use.

7. If you want to test the app through Power Apps local play, use the `Local Play` URL printed in the terminal when the dev server starts.

## Production Build

Create a production build with:

```bash
npm run build
```

The compiled output is written to `my-app/dist/`.

## Optional Checks

Run linting with:

```bash
npm run lint
```

Preview the production build locally with:

```bash
npm run preview
```

## Environment Notes

- No `.env` file is required for the current version of this project.
- The Power Apps config file is `my-app/power.config.json`.
