/* Helper function to format full date */
const formatFullDate = (isoString) => 
{
  const date = new Date(isoString)
  return date.toLocaleDateString("en-US", { 
    weekday: "short", 
    month: "short", 
    day: "numeric",
    year: "numeric"
  })
}
const FlightDetailsModal = ({ flight, onClose }) => 
{
    if (!flight) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-fade-in">
                {/* Header */}
                <div className="bg-linear-to-r from-indigo-600 to-violet-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold">{flight.airline}</h2>
                            <p className="text-indigo-200 text-sm mt-1">
                                {flight.carrierCode}{flight.segments[0]?.number}
                            </p>
                        </div>
                        <button onClick={onClose} className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                {/* Price Summary */}
                <div className="bg-slate-50 rounded-xl p-4 mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500">Total Price</p>
                        <p className="text-3xl font-bold text-slate-800">${flight.price}</p>
                        {
                            flight.basePrice && flight.basePrice !== flight.price && (
                                <p className="text-xs text-slate-400">Base fare: ${flight.basePrice}</p>
                            )
                        }
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-500">{flight.bookableSeats} seats available</p>
                    </div>
                </div>

                {/* Segment Details */}
                <div className="space-y-4 mb-6">
                    <h3 className="font-bold text-slate-800 text-sm uppercase underline tracking-wide">Flight Itinerary</h3>
                    {
                    flight.segments.map((segment, idx) => (
                    <div key={idx} className="relative">
                        {/* Flight Segment Card */}
                        <div className="bg-white rounded-xl border border-slate-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded">
                                    {idx === 0 ? "Departure" : idx === flight.segments.length - 1 ? "Arrival" : `Flight ${segment.number}`}
                                </span>
                                <span className="text-sm font-semibold text-slate-800">
                                    {segment.carrierName} {segment.number}
                                </span>
                                </div>
                                <span className="text-xs text-slate-500">{segment.aircraftName}</span>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                {/* Departure */}
                                <div className="text-center min-w-0 flex-1">
                                    <p className="text-2xl font-bold text-slate-800">
                                        {segment.departure.at.slice(11, 16)}
                                    </p>
                                    <p className="text-sm text-slate-600 font-medium">
                                        {segment.departure.iataCode}
                                        {segment.departure.terminal && ` • T${segment.departure.terminal}`}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        {formatFullDate(segment.departure.at)}
                                    </p>
                                </div>

                                {/* Duration */}
                                <div className="flex-1 flex flex-col items-center px-2 min-w-0">
                                    <p className="text-xs text-slate-400">{segment.duration.replace("PT", "").toLowerCase()}</p>
                                    <div className="w-full flex items-center gap-1 mt-1">
                                        <div className="h-0.5 flex-1 bg-slate-300 rounded-full"></div>
                                        <svg className="w-4 h-4 text-indigo-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                                        </svg>
                                        <div className="h-0.5 flex-1 bg-slate-300 rounded-full"></div>
                                    </div>
                                </div>

                                {/* Arrival */}
                                <div className="text-center min-w-0 flex-1">
                                    <p className="text-2xl font-bold text-slate-800">
                                        {segment.arrival.at.slice(11, 16)}
                                    </p>
                                    <p className="text-sm text-slate-600 font-medium">
                                        {segment.arrival.iataCode}
                                        {segment.arrival.terminal && ` • T${segment.arrival.terminal}`}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        {formatFullDate(segment.arrival.at)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Layover Info (if not last segment) */}
                        {
                            segment.layover && (
                                <div className="flex items-center gap-2 my-2 ml-4">
                                    <div className="flex-1 h-px bg-amber-300"></div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-lg shrink-0">
                                    <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="text-xs text-amber-700 font-medium whitespace-nowrap">
                                        Layover at {segment.layover.airport} • {segment.layover.duration}
                                    </span>
                                    </div>
                                    <div className="flex-1 h-px bg-amber-300"></div>
                                </div>
                            )
                        }
                    </div>
                    ))}
                </div>

                {/* Additional Info Grid */}
                <div className="grid md:grid-cols-2 gap-3 mb-6">
                    <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1">Cabin Class</p>
                        <p className="text-sm font-semibold text-slate-800">{flight.cabinClass || "Economy"}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1">Bookable Seats</p>
                        <p className="text-sm font-semibold text-slate-800">{flight.bookableSeats}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1">Validating Airline</p>
                        <p className="text-sm font-semibold text-slate-800">{flight.validatingAirline}</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1">Last Ticketing Date</p>
                        <p className="text-sm font-semibold text-slate-800">{flight.lastTicketingDate}</p>
                    </div>
                </div>

                {/* Amenities */}
                {
                    flight.amenities && flight.amenities.length > 0 && (
                        <div>
                        <h3 className="font-bold underline text-slate-800 text-sm uppercase tracking-wide mb-2">Amenities</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                            {
                                flight.amenities.map((amenity, idx) => (
                                    <span key={idx} className={`px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600`}>
                                        {amenity.description}
                                    </span>
                                ))
                            }
                        </div>
                        </div>
                    )
                }
                </div>
            </div>
        </div>
    )
}


export default FlightDetailsModal