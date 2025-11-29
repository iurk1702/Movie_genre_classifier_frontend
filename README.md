# Genre Dialogue Lab

Frontend application for the Movie Genre Classifier API. An interactive tool for predicting movie genres from dialogue text using Natural Language Processing.

## Features

- **Interactive Genre Prediction**: Enter dialogue text and get real-time genre predictions with confidence scores
- **Research Dashboard**: Comprehensive analysis with dynamic charts, genre co-occurrence matrices, and model performance metrics
- **Real-time API Integration**: Connected to FastAPI backend for live predictions
- **Modern UI**: Built with React, TypeScript, and shadcn/ui components
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **shadcn/ui** for beautiful, accessible components
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **React Query** for efficient data fetching
- **React Router** for navigation

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend API running (see [backend repository](https://github.com/your-username/Movie_genre_classifier))

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd genre-dialogue-lab
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   echo "VITE_API_BASE_URL=http://localhost:8000/api" > .env
   ```
   
   For production, update this to your deployed backend URL:
   ```
   VITE_API_BASE_URL=https://your-backend.onrender.com/api
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:8080` (or the port shown in terminal)

## Project Structure

```
src/
├── components/
│   ├── genre-predictor/    # Main application components
│   │   ├── ToolTab.tsx     # Genre prediction interface
│   │   ├── ResearchTab.tsx # Research dashboard
│   │   ├── Hero.tsx        # Landing page hero section
│   │   ├── Navigation.tsx # Navigation component
│   │   └── Heatmap.tsx     # Genre co-occurrence visualization
│   └── ui/                  # shadcn/ui components
├── services/
│   └── api.ts              # API client for backend communication
├── pages/
│   ├── Index.tsx           # Main page with tab navigation
│   └── NotFound.tsx        # 404 page
├── data/
│   └── mockData.ts         # Mock data (fallback for development)
├── hooks/
│   └── use-toast.ts       # Toast notification hook
└── lib/
    └── utils.ts            # Utility functions
```

## API Integration

The frontend connects to the FastAPI backend. See `INTEGRATION.md` for detailed API documentation.

### Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: `http://localhost:8000/api`)

### API Endpoints Used

- `POST /api/predict` - Predict genres from dialogue
- `GET /api/research/overview` - Project overview
- `GET /api/research/genre-distribution` - Genre frequency data
- `GET /api/research/genre-cooccurrence` - Genre co-occurrence matrix
- `GET /api/research/model-performance` - Model performance metrics

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Set environment variable: `VITE_API_BASE_URL` = your backend URL
4. Deploy

The build will automatically run and deploy.

### Build for Production

```bash
npm run build
```

The `dist/` folder contains the production build ready for deployment.

## Features Overview

### Tool Tab
- Text input for dialogue entry
- Example dialogues for quick testing
- Real-time genre predictions with probability scores
- Top genres visualization
- Confidence indicators

### Research Tab
- Project overview and methodology
- Genre frequency distribution charts
- Genre co-occurrence heatmaps
- Model performance metrics
- Per-genre performance analysis
- Word frequency analysis

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Backend API: [Movie Genre Classifier](https://github.com/your-username/Movie_genre_classifier)
- UI Components: [shadcn/ui](https://ui.shadcn.com/)
- Data Visualization: [Recharts](https://recharts.org/)
