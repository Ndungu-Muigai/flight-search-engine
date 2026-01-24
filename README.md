# SkyJourney - Flight Search Engine

A modern, responsive flight search application built with React and integrated with the Amadeus API.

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

This application uses the Amadeus API for real-time flight data. To use the API functionality, you need to configure your Amadeus API credentials.

### Getting Your API Credentials

1. Visit [Amadeus for Developers](https://developers.amadeus.com/)
2. Sign in or create a new account
3. Navigate to your Self-Service Workspace
4. Create a new application and copy the **API Key** and **API Secret**

### Configuration

1. Create a `.env` file in the project root:
   ```bash
   touch .env
   ```

2. Edit `.env` and add your Amadeus credentials:
   ```env
   VITE_AMADEUS_BASE_URL=https://test.api.amadeus.com
   VITE_AMADEUS_CLIENT_ID=your_amadeus_api_key
   VITE_AMADEUS_CLIENT_SECRET=your_amadeus_api_secret
   ```

3. The application will automatically authenticate with Amadeus using OAuth2

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_AMADEUS_BASE_URL` | Amadeus API base URL (use test.api.amadeus.com for testing) | Yes |
| `VITE_AMADEUS_CLIENT_ID` | Your Amadeus API Key | Yes |
| `VITE_AMADEUS_CLIENT_SECRET` | Your Amadeus API Secret | Yes |
| `VITE_APP_TITLE` | Application title | No |
| `VITE_DEFAULT_CURRENCY` | Default currency for prices (default: USD) | No |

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

## API Endpoints Used

The application uses the Amadeus API v2 endpoints:

- **GET** `/v2/shopping/flight-offers` - Search for flight offers
- **GET** `/v1/reference-data/locations` - Get airport/city suggestions (autocomplete)
- **POST** `/v1/security/oauth2/token` - OAuth2 authentication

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

- [Amadeus for Developers](https://developers.amadeus.com/) for providing flight data API

