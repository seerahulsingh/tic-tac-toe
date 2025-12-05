# Tic Tac Toe vs Bot

A modern, responsive Tic Tac Toe game built with React, featuring an AI opponent with adjustable difficulty levels and full PWA support.

## Features

- 🎮 Play against an intelligent AI bot with minimax algorithm
- 🎚️ Three difficulty levels: Easy, Medium, and Hard
- 📱 Fully responsive design with beautiful animations
- 🌙 Dark theme with gradient backgrounds
- 📊 Score tracking across multiple games
- 💾 PWA (Progressive Web App) support - install and play offline!
- ⚡ Built with Vite for lightning-fast development

## PWA Features

This app is installable as a Progressive Web App:

- **Offline Support**: Play even without an internet connection
- **Install on Device**: Add to your home screen on mobile or desktop
- **Auto-updates**: The app automatically updates when new versions are available
- **App-like Experience**: Full-screen mode with native app feel

### Installing the PWA

**On Desktop (Chrome/Edge):**
1. Visit the app in your browser
2. Click the install icon in the address bar (⊕ or install button)
3. Click "Install" in the popup

**On Mobile (iOS Safari):**
1. Open the app in Safari
2. Tap the Share button
3. Scroll down and tap "Add to Home Screen"

**On Mobile (Android Chrome):**
1. Open the app in Chrome
2. Tap the menu button (⋮)
3. Tap "Add to Home Screen" or "Install App"

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **vite-plugin-pwa** - PWA functionality with Workbox

## Development

### Prerequisites

- Node.js 16+ and npm

### Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory, including:
- Service worker (`sw.js`) for offline functionality
- Web app manifest (`manifest.webmanifest`)
- Optimized assets and chunks
- PWA icons

## Deployment

The app can be deployed to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Push the `dist/` folder to `gh-pages` branch
- **Firebase Hosting**: `firebase deploy`

Make sure to configure your hosting to serve the app over HTTPS, as PWA features require a secure connection.
