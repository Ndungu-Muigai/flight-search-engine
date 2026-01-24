const FlightCard = ({ flight, onViewDetails }) =>
{
  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 overflow-hidden hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 border border-slate-100 group flex flex-col h-full">
      {/* Main Card Content */}
      <div className="p-5 flex-1">
        {/* Airline Info */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-linear-to-br from-indigo-100 to-violet-100 rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-slate-800 truncate">{flight.airline}</h4>
            <p className="text-xs text-slate-500 truncate">{flight.carrierCode}{flight.segments[0]?.number}</p>
          </div>
        </div>

        {/* Flight Path */}
        <div className="flex items-center justify-between gap-2 mb-4">
          {/* Departure */}
          <div className="text-center min-w-0">
            <p className="text-xl font-bold text-slate-800">{flight.departureTime}</p>
            <p className="text-xs text-slate-500 truncate">{flight.departureAirport}</p>
          </div>

          {/* Duration & Stops */}
          <div className="flex-1 flex flex-col items-center px-2 min-w-0">
            <p className="text-xs text-slate-400 mb-1 truncate">{flight.duration}</p>
            <div className="w-full flex items-center gap-1">
              <div className="h-0.5 flex-1 bg-linear-to-r from-slate-300 to-indigo-500 rounded-full"></div>
              <div className="relative shrink-0">
                {
                  flight.stops === 0 
                  ? 
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                  : 
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                }
              </div>
              <div className="h-0.5 flex-1 bg-linear-to-r from-indigo-500 to-slate-300 rounded-full"></div>
            </div>
            <p className="text-xs text-slate-400 mt-1 truncate">
              {flight.stops === 0 ? "Non-stop" : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
            </p>
          </div>

          {/* Arrival */}
          <div className="text-center min-w-0">
            <p className="text-xl font-bold text-slate-800">{flight.arrivalTime}</p>
            <p className="text-xs text-slate-500 truncate">{flight.arrivalAirport}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-slate-100 my-3"></div>

        {/* Price & CTA */}
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">${flight.price}</p>
          </div>
          <button onClick={() => onViewDetails(flight)} className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-2 py-2 rounded shadow transition-colors duration-200">View details</button>
        </div>
      </div>

      {/* Footer with seats info */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <span className={`text-xs font-medium ${flight.bookableSeats <= 5 ? "text-red-600" : "text-green-600"}`}>
          {flight.bookableSeats} seats available
        </span>
        <span className="text-xs text-slate-500">
          {flight.cabinClass || "Economy"}
        </span>
      </div>
    </div>
  )
}

export default FlightCard