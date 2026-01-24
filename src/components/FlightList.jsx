import { useState } from "react"
import FlightCard from "./FlightCard"
import FlightDetailsModal from "./FlightDetailsModal"
import Skeleton from "./Skeleton"

const FlightList = ({ flights, loading, hasSearched, error }) => 
{
  const [selectedFlight, setSelectedFlight] = useState(null)

  if (loading) 
  {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 h-64">
            <Skeleton className="h-6 w-32 mb-4" />
            <div className="flex items-center gap-8 mb-6">
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-2 w-32" />
              <Skeleton className="h-8 w-16" />
            </div>
            <Skeleton className="h-10 w-24" />
          </div>
        ))}
      </div>
    )
  }

  // Don't show empty state if we haven't searched yet
  if (!hasSearched && flights.length === 0) 
  {
    return (
      <div className="bg-white p-12 rounded-2xl text-center border border-slate-100 shadow-lg shadow-slate-200/50">
        <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Search for flights</h3>
        <p className="text-slate-500">Enter your origin, destination, and departure date to find available flights.</p>
      </div>
    )
  }

  if (error && flights.length === 0) 
  {
    return (
      <div className="bg-white p-12 rounded-2xl text-center border border-slate-100 shadow-lg shadow-slate-200/50">
        <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">No results available</h3>
        <p className="text-slate-500">We couldn't find any flights matching your criteria. Try adjusting your search parameters.</p>
      </div>
    )
  }

  if (flights.length === 0) 
  {
    return (
      <div className="bg-white p-12 rounded-2xl text-center border border-slate-100 shadow-lg shadow-slate-200/50">
        <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">No flights found</h3>
        <p className="text-slate-500">Try adjusting your filters to find more results.</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-800">
          {flights.length} {flights.length === 1 ? "flight" : "flights"} found
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Sort by:</span>
          <select className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:border-indigo-500 focus:outline-none bg-white">
            <option>Price</option>
            <option>Duration</option>
            <option>Departure</option>
          </select>
        </div>
      </div>

      {/* Flight Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {flights.map(flight => (
          <FlightCard 
            key={flight.id} 
            flight={flight} 
            onViewDetails={setSelectedFlight}
          />
        ))}
      </div>

      {/* Details Modal */}
      {selectedFlight && (
        <FlightDetailsModal 
          flight={selectedFlight} 
          onClose={() => setSelectedFlight(null)}
        />
      )}
    </div>
  )
}

export default FlightList

