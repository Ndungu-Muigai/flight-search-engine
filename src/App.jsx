import { useMemo, useState, useEffect } from "react"
import { searchFlights, APIError } from "./services/api"
import { resolveCityToIATA } from "./services/locations"

import SearchForm from "./components/SearchForm"
import Filters from "./components/Filters"
import FlightList from "./components/FlightList"
import PriceChart from "./components/PriceChart"

import "./App.css"

const App = () => 
{
  const [flights, setFlights] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  const [filters, setFilters] = useState(
  {
    maxPrice: 1000,
    stops: [],
    airlines: []
  })

  /* Function to handle flight search */
  const handleSearch = async searchParams => 
  {
    try 
    {
      setLoading(true)
      setError(null)
      setHasSearched(true)

      // Reset filters on new search
      setFilters({maxPrice: 1000, stops: [], airlines: []})

      const [originCode, destinationCode] = await Promise.all([
        resolveCityToIATA(searchParams.origin),
        resolveCityToIATA(searchParams.destination)
      ])

      if (!originCode || !destinationCode) 
      {
        setFlights([])
        setError("We couldn't recognize one of the locations. Try a major city or airport.")
        return
      }
      
      const results = await searchFlights(
      {
        origin: originCode,
        destination: destinationCode,
        departureDate: searchParams.departureDate
      })

      if (!results || results.length === 0) 
      {
        setFlights([])
        setError("No flights found. Try different dates or destinations.")
        return
      }

      setFlights(results)
    } 
    catch (err) 
    {
      console.error("Search error:", err)

      if (err instanceof APIError) 
      {
        if (Array.isArray(err.details)) 
        {
          setError(err.details.join(". "))
        } 
        else 
        {
          setError(err.message)
        }
      } 
      else 
      {
        setError("Unable to fetch flights right now. Please check your connection and try again.")
      }

      setFlights([])
    } 
    finally 
    {
      setLoading(false)
    }
  }

  /* Filtered flights */
  const filteredFlights = useMemo(() => 
  {
    return flights.filter(flight => 
    {
      const priceMatch = flight.price <= filters.maxPrice
      const stopsMatch = filters.stops.length === 0 || filters.stops.includes(flight.stops)
      const airlineMatch = filters.airlines.length === 0 || filters.airlines.includes(flight.airline)

      return priceMatch && stopsMatch && airlineMatch
    })
  }, [flights, filters])

  /* Fliter the flight data */
  const availableAirlines = useMemo(() => 
  {
    return [...new Set(flights.map((f) => f.airline))].sort()
  }, [flights])

  const maxAvailablePrice = useMemo(() => 
  {
    if (flights.length === 0) return 1000
    return Math.ceil(Math.max(...flights.map((f) => f.price)))
  }, [flights])

  // Sync max price filter with new results
  useEffect(() => 
  {
    setFilters(prev => ({...prev, maxPrice: maxAvailablePrice}))
  }, [maxAvailablePrice])

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">SkyJourney</h1>
              <p className="text-xs text-slate-500">Search flights across the globe</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <SearchForm onSearch={handleSearch} loading={loading} />

        {/* Displaying error message if any */}
        {
          error && 
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-red-800">Unable to complete search</h3>
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              </div>
            </div>
        }

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
          <Filters flights={flights} airlines={availableAirlines} maxPrice={maxAvailablePrice} filters={filters} setFilters={setFilters} loading={loading}/>

          <div className="space-y-6">
            <FlightList flights={filteredFlights} loading={loading} hasSearched={hasSearched} error={error}/>
            <PriceChart flights={filteredFlights} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
