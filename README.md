# Real-Time ISS & News Dashboard

A polished, production-ready React + Vite dashboard built for a college end-semester project. This application tracks the International Space Station (ISS) in real-time, displays global news, and features an AI-powered chatbot restricted to dashboard data.

## 🚀 Features

### 1. Live ISS Tracking
- **Real-time Map:** Interactive Leaflet map showing current ISS position.
- **Trajectory Path:** Visualizes the last 15 tracked positions.
- **Speed Calculation:** Computes real-time speed in km/h using the Haversine formula.
- **Reverse Geocoding:** Shows the nearest city, country, or ocean name.
- **Astronaut Info:** Lists all people currently in space and their respective spacecraft.

### 2. News Dashboard
- **Live News Feed:** Fetches latest headlines via NewsAPI.
- **Search & Sort:** Filter articles by keywords and sort by date or source.
- **Caching:** Implements a 15-minute localStorage cache with graceful stale-data fallback.
- **Data Visualization:** Doughnut chart showing news distribution by source.

### 3. AI Space Assistant
- **Context-Aware:** Powered by Mistral-7B via Hugging Face.
- **Strict Logic:** Answers queries ONLY based on dashboard data (ISS stats, people in space, and news articles).
- **Modern UI:** Floating chat interface with persistent message history and typing indicators.

### 4. Premium UI/UX
- **Dark/Light Mode:** Full theme support with persistent user preference.
- **Responsive Design:** Optimized for mobile, tablet, and desktop screens.
- **Modern Tech Stack:** Tailwind CSS, Lucide icons, Recharts, and Framer-like CSS animations.
- **Robustness:** Full loading states (skeletons/spinners) and error handling with retry options.

## 🛠️ Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Maps:** Leaflet.js / React-Leaflet
- **Charts:** Recharts (SVG based)
- **Icons:** Lucide React
- **API Client:** Fetch API
- **State Management:** Custom React Hooks
- **AI Model:** mistralai/Mistral-7B-Instruct-v0.2

## 📦 Setup Instructions

1. **Clone the repository** (if applicable) or enter the directory:
   ```bash
   cd iss-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your API keys:
   ```bash
   VITE_NEWS_API_KEY=your_news_api_key_here
   VITE_AI_TOKEN=your_huggingface_token_here
   ```
   *Note: Get a free News API key at newsapi.org and a Hugging Face token at huggingface.co.*

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## 🌐 Deployment (Vercel)

1. Push your code to GitHub.
2. Connect your repository to Vercel.
3. Add the `VITE_NEWS_API_KEY` and `VITE_AI_TOKEN` to the Project Settings > Environment Variables.
4. Vercel will automatically detect Vite and deploy.

## 📝 Project Structure

- `src/components/`: Reusable UI elements and dashboard sections.
- `src/hooks/`: Business logic and data fetching hooks.
- `src/services/`: API integration services.
- `src/utils/`: Formatting, calculations (Haversine), and storage helpers.
- `src/index.css`: Global styles, design tokens, and custom animations.
