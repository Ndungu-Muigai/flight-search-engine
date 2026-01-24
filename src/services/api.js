/**
 * Amadeus API Service Layer
 * Test Environment
 */

const BASE_URL = import.meta.env.VITE_AMADEUS_BASE_URL
const CLIENT_ID = import.meta.env.VITE_AMADEUS_CLIENT_ID
const CLIENT_SECRET = import.meta.env.VITE_AMADEUS_CLIENT_SECRET


let accessToken = null
let tokenExpiry = null

/* Error base class */
export class APIError extends Error 
{
  constructor(message, statusCode, details = null) 
  {
    super(message)
    this.name = "APIError"
    this.statusCode = statusCode
    this.details = details
  }
}

/* Authentication */
const getAccessToken = async () => 
{
  if (accessToken && tokenExpiry > Date.now()) 
  {
    return accessToken
  }

  const res = await fetch(`${BASE_URL}/v1/security/oauth2/token`, 
  {
    method: "POST",
    headers: 
    {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams(
    {
      grant_type: "client_credentials",
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET
    })
  })

  if (!res.ok) 
  {
    throw new APIError("Failed to authenticate with Amadeus", res.status)
  }

  const data = await res.json()
  accessToken = data.access_token
  tokenExpiry = Date.now() + data.expires_in * 1000

  return accessToken
}

/* Validating search params */
export const validateSearchParams = (params) => 
{
  const errors = []

  if (!params.origin) errors.push("Origin is required")
  if (!params.destination) errors.push("Destination is required")
  if (!params.departureDate) errors.push("Departure date is required")

  if (params.origin === params.destination) 
  {
    errors.push("Origin and destination must be different")
  }

  return { isValid: errors.length === 0, errors }
}

/* Flight search API endpoint */
export const searchFlights = async ({origin, destination, departureDate, adults = 1, currency = "USD"}) => 
{
  const validation = validateSearchParams({ origin, destination, departureDate })
  if (!validation.isValid) 
  {
    throw new APIError("Invalid search parameters", 400, validation.errors)
  }

  const token = await getAccessToken()

  const params = new URLSearchParams(
  {
    originLocationCode: origin.toUpperCase(),
    destinationLocationCode: destination.toUpperCase(),
    departureDate,
    adults,
    currencyCode: currency,
    max: 20
  })

  const res = await fetch(`${BASE_URL}/v2/shopping/flight-offers?${params}`,
    {
      headers: 
      {
        Authorization: `Bearer ${token}`
      }
    }
  )

  if (!res.ok) 
  {
    const err = await res.json().catch(() => ({}))
    throw new APIError("Failed to fetch flights", res.status, err)
  }

  const data = await res.json()
  return transformFlightData(data)
}

/* Transporming the flight search response into a formatted object for UI display*/

export const transformFlightData = (apiResponse) => 
{
  const offers = apiResponse?.data || []
  const dictionaries = apiResponse?.dictionaries || {}
  const locations = dictionaries.locations || {}

  return offers.map((offer, idx) => 
  {
    const itinerary = offer.itineraries[0]
    const segments = itinerary.segments

    const first = segments[0]
    const last = segments[segments.length - 1]

    const carrierCode = first.carrierCode
    const airline = dictionaries.carriers?.[carrierCode] || carrierCode

    // Build detailed segments info
    const detailedSegments = segments.map((segment, sIdx) => {
      const nextSegment = segments[sIdx + 1]
      const carrierName = dictionaries.carriers?.[segment.carrierCode] || segment.carrierCode
      const aircraftName = dictionaries.aircraft?.[segment.aircraft?.code] || segment.aircraft?.code || "Unknown"

      return {
        ...segment,
        carrierName,
        aircraftName,
        // Calculate layover if not last segment
        layover: nextSegment ? {
          airport: nextSegment.departure.iataCode,
          city: locations[nextSegment.departure.iataCode]?.cityCode || nextSegment.departure.iataCode,
          duration: calculateDuration(segment.arrival.at, nextSegment.departure.at)
        } : null
      }
    })

    // Get amenities from first segment
    const amenities = offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.amenities || []
    const brandedFare = offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.brandedFareLabel || ""
    const cabinClass = offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.cabin || ""

    return {
      id: offer.id || idx,
      airline,
      carrierCode,
      price: Math.round(offer.price.total),
      currency: offer.price.currency,
      basePrice: Math.round(offer.price.base),
      stops: segments.length - 1,
      departureTime: first.departure.at.slice(11, 16),
      arrivalTime: last.arrival.at.slice(11, 16),
      fullDepartureDate: formatDate(first.departure.at),
      fullArrivalDate: formatDate(last.arrival.at),
      departureAirport: first.departure.iataCode,
      departureTerminal: first.departure.terminal || "-",
      arrivalAirport: last.arrival.iataCode,
      arrivalTerminal: last.arrival.terminal || "-",
      duration: itinerary.duration.replace("PT", "").toLowerCase(),
      originAirport: first.departure.iataCode,
      destinationAirport: last.arrival.iataCode,
      segments: detailedSegments,
      bookableSeats: offer.numberOfBookableSeats,
      cabinClass,
      brandedFare,
      amenities,
      lastTicketingDate: offer.lastTicketingDate,
      validatingAirline: offer.validatingAirlineCodes?.[0] || carrierCode
    }
  })
}

/* Helper function to calculate duration between two ISO dates */
const calculateDuration = (arrivalISO, departureISO) => 
{
  const arrival = new Date(arrivalISO)
  const departure = new Date(departureISO)
  const diffMs = departure - arrival
  
  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
  
  return `${hours}h ${minutes}m`
}

/* Helper function to format ISO date to readable format */
const formatDate = (isoString) => 
{
  const date = new Date(isoString)
  const options = { 
    weekday: "short", 
    month: "short", 
    day: "numeric", 
    hour: "numeric", 
    minute: "2-digit",
    hour12: true 
  }
  return date.toLocaleDateString("en-US", options)
}

/* City and airport autocomplete */
export const getAirportSuggestions = async keyword => 
{
  if (!keyword || keyword.length < 2) return []

  const token = await getAccessToken()

  const res = await fetch(`${BASE_URL}/v1/reference-data/locations?keyword=${keyword}&subType=CITY,AIRPORT`,
    {
      headers: 
      {
        Authorization: `Bearer ${token}`
      }
    }
  )

  if (!res.ok) return []

  const data = await res.json()

  return data.data.map(item => (
  {
    label: `${item.name}, ${item.address.countryName}`,
    code: item.iataCode
  }))

}