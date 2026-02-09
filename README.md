# Singlish to Sinhala AI Converter

A modern, responsive web application that converts Singlish (Romanized Sinhala) into natural Sinhala script using Google Gemini AI. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- **AI-Powered Conversion**: Uses Google Gemini Pro for accurate context-aware transliteration.
- **Tone Selection**: Choose between "Formal" and "Casual" Sinhala output.
- **Smart Handling**: Preserves English technical terms (e.g., "API", "React") automatically.
- **History**: Saves recent conversions locally in your browser.
- **Responsive UI**: optimized for desktop and mobile devices with dark mode support.
- **Privacy Focused**: No data storage on servers; history is local-only.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI**: Google Gemini API via `@google/generative-ai`
- **Icons**: Lucide React

## Getting Started

### 1. Prerequisites

- Node.js 18.17 or later
- A Google Gemini API Key (Get one here: [Google AI Studio](https://aistudio.google.com/app/apikey))

### 2. Installation

1.  Navigate to the project directory:
    ```bash
    cd sinhlese-coversion
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### 3. Environment Setup

1.  Create a `.env.local` file in the root directory:
    ```bash
    touch .env.local
    # or manually create the file
    ```

2.  Add your Gemini API Key to `.env.local`:
    ```env
    GEMINI_API_KEY=your_actual_api_key_here
    ```

### 4. Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/page.tsx`: Main application page.
- `src/app/api/convert/route.ts`: Secure API route handling Gemini AI calls.
- `src/components/`: UI components (ConverterUi, ToneToggle, HistoryList).
- `src/app/globals.css`: Global styles and Tailwind configuration.

## License

MIT
