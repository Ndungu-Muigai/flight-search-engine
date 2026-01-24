# SkyJourney - Flight Search Engine

A modern, responsive flight search application built with React and integrated with the Sky-Scrapper API.

## Description

SkyJourney is a React-based web application that allows users to search for flights, compare prices, and visualize price trends. The application features a clean, responsive UI with filtering capabilities and interactive charts for price analysis.

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Recharts** - Charting library
- **Lucide React** - Icon library
- **date-fns** - Date manipulation

## API Integration

This application uses the Sky-Scrapper API for real-time flight data. To use the API functionality, you need to configure your API credentials.

### Getting Your API Key

1. Visit [Sky-Scrapper API on RapidAPI](https://rapidapi.com/tipsters/api/skyscanner-api)
2. Click "Subscribe to Test" to get your API key (free tier available)
3. Copy your API key from the API console

### Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and add your API key:
   ```env
   VITE_RAPIDAPI_KEY=your_rapidapi_key_here
   ```

3. The application will automatically use your API credentials

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_RAPIDAPI_KEY` | Your RapidAPI key for Sky-Scrapper | Yes |
| `VITE_API_BASE_URL` | API base URL (defaults to Sky-Scrapper) | No |
| `VITE_API_HOST` | API host (defaults to skyscanner-api.p.rapidapi.com) | No |
| `VITE_APP_TITLE` | Application title | No |
| `VITE_DEFAULT_CURRENCY` | Default currency for prices | No |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd flight-search-engine
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your API key (see above)

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
flight-search-engine/
├── src/
│   ├── components/
│   │   ├── FlightCard.jsx    # Individual flight display card
│   │   ├── FlightList.jsx    # Flight results list
│   │   ├── Filters.jsx       # Filter sidebar
│   │   ├── PriceChart.jsx    # Price trend chart
│   │   ├── SearchForm.jsx    # Search input form
│   │   └── Skeleton.jsx      # Loading skeleton components
│   ├── services/
│   │   └── api.js            # Sky-Scrapper API integration
│   ├── data/
│   │   └── mockFlights.js    # Mock data for development
│   ├── App.jsx               # Main application component
│   ├── App.css               # Global styles
│   └── main.jsx              # Application entry point
├── public/                   # Static assets
├── .env.example              # Environment variable template
├── .env.local                # Local environment variables (gitignored)
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## API Endpoints Used

The application uses the Sky-Scrapper API v3 live search endpoints:

- **POST** `/flights/live/search/create` - Create a new flight search
- **POST** `/flights/live/search/poll` - Poll for updated prices
- **GET** `/places/autocomplete` - Get airport/city suggestions

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Recharts** - Charting library
- **Lucide React** - Icon library
- **date-fns** - Date manipulation

## Development

### Running Tests

```bash
npm run test
```

### Linting

```bash
npm run lint
```

## License

MIT License - feel free to use this project for learning and development purposes.

## Acknowledgments

- [Sky-Scrapper API](https://skyscanner-api.p.rapidapi.com/) for providing flight data
- [RapidAPI](https://rapidapi.com/) for API hosting and management

