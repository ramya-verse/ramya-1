# Quote of the Day Card Maker (AuraQuote)

A modern, responsive web application that generates meaningful quotes using **Google Gemini AI**, automatically pairs them with aesthetic visual themes, lets you customize every detail in a live Card Editor studio, and exports crisp high-resolution **PNG quote cards**.

---

## Features

### Core Features
- **AI Quote Generator (Gemini API)**: Generate original, mood- and category-matched quotes powered by Google Gemini (`gemini-2.5-flash` by default). Includes structured JSON output, graceful error handling, and curated studio fallback quotes when no API key is configured.
- **Mood Selection**: Choose from *Happy*, *Sad*, *Motivated*, *Confident*, *Peaceful*, or *Stressed*.
- **Category Selection**: Choose from *Motivation*, *Love*, *Success*, *Life*, *Friendship*, *Happiness*, or *Self-Growth*.
- **Personalization**: Add your name / recipient and a custom message directly onto the card.
- **Automatic Card Design**: Every generated or daily quote is automatically styled into a ready-to-download card.
- **Background Customization**: 20 curated palettes across *Gradients*, *Solids*, and *Artistic* mesh textures, plus custom solid colors and custom linear gradients with angle control.
- **Font & Typography Customization**: 8 curated Google Fonts (*Playfair Display*, *Cormorant Garamond*, *DM Serif Display*, *Lora*, *Plus Jakarta Sans*, *Space Grotesk*, *Caveat*, *JetBrains Mono*), font size, line height, letter spacing, alignment, text color, and accent color.
- **High-Resolution PNG Download**: Powered by `html-to-image` with font readiness checks and unscaled canonical rendering across *1:1 Square (1080×1080)*, *4:5 Portrait (1080×1350)*, *9:16 Story (1080×1920)*, and *16:9 Wide (1280×720)*.
- **Regenerate Option**: One-click regenerate inside both the Quote Generator and the Card Editor (automatically avoids repeating recent quotes).

### Additional Features
- **Daily Quote**: Displays a deterministic fresh quote every calendar day on the Home page.
- **AI Theme Suggestions**: Recommends a matching background, font, and template for each quote based on tone and mood.
- **Custom Quotes**: Dedicated *Custom Quote* tab with validation to design cards using your own words.
- **Multiple Templates**: 6 distinct layouts — *Editorial*, *Minimal*, *Polaroid*, *Glass*, *Poster*, and *Letterpress*.
- **Favourites Gallery**: Save, search, filter (by mood/category), re-edit, quick-download, or delete favourite cards persisted in `localStorage`.
- **Share Options**: Native Web Share API (with PNG file when supported), Copy Quote Text, Copy Card Image PNG, and quick X / WhatsApp share links.

---

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + Google Fonts
- **AI Integration**: Google Gemini REST API (`generateContent` with JSON response mode)
- **Icons**: `lucide-react`
- **Image Export**: `html-to-image`
- **Storage**: Browser `localStorage`

---

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ApiKeyModal.tsx       # Optional in-browser Gemini API key setup
│   │   ├── EditorPage.tsx        # Live Card Editor studio + inspector tabs
│   │   ├── FavouritesPage.tsx    # Saved cards gallery, search & filters
│   │   ├── Footer.tsx
│   │   ├── GeneratorPage.tsx     # AI generator & Custom quote creator
│   │   ├── HomePage.tsx          # Hero, Daily Quote preview & features
│   │   ├── Navbar.tsx            # Responsive desktop + mobile bottom nav
│   │   ├── QuoteCard.tsx         # 6 aesthetic card templates renderer
│   │   ├── ScaledCardPreview.tsx # Responsive preview scaler
│   │   ├── ShareModal.tsx        # Share / copy text / copy PNG modal
│   │   └── Toast.tsx
│   ├── data/
│   │   ├── fallbackQuotes.ts     # Curated mood/category quote library
│   │   └── options.ts            # Moods, categories, fonts, palettes, ratios
│   ├── services/
│   │   ├── exportService.ts      # html-to-image PNG download & share helpers
│   │   ├── geminiService.ts      # Gemini API integration + daily quote logic
│   │   └── storageService.ts     # localStorage persistence helpers
│   ├── types/
│   │   └── quote.ts
│   ├── utils/
│   │   ├── date.ts
│   │   └── themeMatcher.ts       # Contextual visual theme pairing
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18+ (LTS recommended) and `npm`

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Then set your Google Gemini API key (get one from [Google AI Studio](https://aistudio.google.com/app/apikey)):
```env
VITE_GEMINI_API_KEY=your_actual_gemini_api_key
VITE_GEMINI_MODEL=gemini-2.5-flash
```
> **No key yet?** The app works immediately out of the box using curated studio quotes. You can also enter a Gemini API key later via the **AI Settings** button in the app header (stored strictly in your browser's `localStorage`).

### 4. Run Locally
```bash
npm run dev
```
Open the URL printed in your terminal (usually `http://localhost:5173`).

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## Security Notes
- Never commit `.env` or API keys to version control — `.gitignore` excludes all `.env*` files except `.env.example`.
- User-entered API keys from the **AI Settings** modal are stored only in browser `localStorage` on the user's device.

## License
MIT
