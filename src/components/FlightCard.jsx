const FlightCard = ({ flight }) => 
{
  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 flex flex-col sm:flex-row justify-between items-center gap-6 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 border border-slate-100 group">
      {/* Left Section - Airline & Times */}
      <div className="flex-1 w-full">
        {/* Airline Info */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-linear-to-br from-indigo-100 to-violet-100 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-slate-800">{flight.airline}</h4>
            <p className="text-xs text-slate-500">Flight {flight.id}</p>
          </div>
        </div>

        {/* Flight Path */}
        <div className="flex items-center justify-between gap-4">
          {/* Departure */}
          <div className="text-center">
            <p className="text-xl font-bold text-slate-800">{flight.departureTime}</p>
            <p className="text-xs text-slate-500">Depart</p>
          </div>

          {/* Duration & Stops */}
          <div className="flex-1 flex flex-col items-center px-4">
            <p className="text-xs text-slate-400 mb-1">{flight.duration}</p>
            <div className="w-full flex items-center gap-1">
              <div className="h-0.5 flex-1 bg-linear-to-r from-slate-300 to-indigo-500 rounded-full"></div>
              <div className="relative">
                {flight.stops === 0 ? (
                  <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                ) : (
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                )}
              </div>
              <div className="h-0.5 flex-1 bg-linear-to-r from-indigo-500 to-slate-300 rounded-full"></div>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {flight.stops === 0 ? "Non-stop" : `${flight.stops} stop`}
            </p>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-xl font-bold text-slate-800">{flight.arrivalTime}</p>
            <p className="text-xs text-slate-500">Arrive</p>
          </div>
        </div>
      </div>

      {/* Divider for mobile */}
      <div className="w-full h-px bg-slate-100 sm:hidden"></div>

      {/* Right Section - Price & CTA */}
      <div className="flex sm:flex-col items-center sm:items-end gap-4 min-w-35">
        <div className="text-right">
          <p className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            ${flight.price}
          </p>
          <p className="text-xs text-slate-400">per person</p>
        </div>
        <button className="btn btn-primary">View details</button>
      </div>
    </div>
  )
}

export default FlightCard