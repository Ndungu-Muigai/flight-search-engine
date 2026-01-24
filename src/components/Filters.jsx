import Skeleton from "./Skeleton"

const Filters = ({ flights, airlines, maxPrice, filters, setFilters, loading }) => 
{
  if (loading && flights.length === 0) 
  {
    return (
      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-5 space-y-6 border border-slate-100">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    )
  }

  // Use available airlines from props, or derive from flights if not provided
  const availableAirlines = airlines || [...new Set(flights.map(f => f.airline))]
  
  // Use maxPrice from props, or derive from flights
  const filterMaxPrice = maxPrice > 0 ? maxPrice : (flights.length > 0 ? Math.max(...flights.map(f => f.price)) : 1000)

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 sticky top-24 border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-lg text-slate-800">Filters</h3>
        <span className="text-xs font-medium px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-full">{flights.length} flights</span>
      </div>

      {/* Price Filter */}
      <div className="mb-8 pb-6 border-b border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold text-slate-700">Max Price</p>
          <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-lg">${filters.maxPrice}</span>
        </div>
        <input type="range" min="100" max={filterMaxPrice} value={filters.maxPrice} onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 hover:accent-indigo-700"/>
        <div className="flex justify-between text-xs text-slate-400 mt-2">
          <span>$100</span>
          <span>${filterMaxPrice}</span>
        </div>
      </div>

      {/* Stops Filter */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <p className="text-sm font-semibold text-slate-700 mb-4">Stops</p>
        <div className="space-y-3">
          {[0, 1].map(stop => (
            <label key={stop} className="flex items-center group cursor-pointer">
              <div className="relative flex items-center">
                <input type="checkbox" className="peer h-5 w-5 cursor-pointer appearance-none rounded-lg border-2 border-slate-300 checked:border-indigo-600 checked:bg-indigo-600 transition-all duration-200" checked={filters.stops.includes(stop)} onChange={() => setFilters(prev => ({...prev, stops: prev.stops.includes(stop) ? prev.stops.filter(s => s !== stop) : [...prev.stops, stop]}))}/>
                <svg className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="ml-3 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{stop === 0 ? "Non-stop" : "1 stop"}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Airlines Filter */}
      <div>
        <p className="text-sm font-semibold text-slate-700 mb-4">Airlines</p>
        <div className="space-y-3">
          {
            availableAirlines.map(airline => (
              <label key={airline} className="flex items-center group cursor-pointer">
                <div className="relative flex items-center">
                  <input type="checkbox" className="peer h-5 w-5 cursor-pointer appearance-none rounded-lg border-2 border-slate-300 checked:border-indigo-600 checked:bg-indigo-600 transition-all duration-200" checked={filters.airlines.includes(airline)} onChange={() =>setFilters(prev => ({...prev, airlines: prev.airlines.includes(airline) ? prev.airlines.filter(a => a !== airline) : [...prev.airlines, airline]}))}/>
                  <svg className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="ml-3 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{airline}</span>
              </label>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Filters