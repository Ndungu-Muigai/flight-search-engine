const AMADEUS_BASE_URL = "https://test.api.amadeus.com"
const CLIENT_ID = import.meta.env.VITE_AMADEUS_CLIENT_ID
const CLIENT_SECRET = import.meta.env.VITE_AMADEUS_CLIENT_SECRET

let accessToken = null

// Get OAuth token
const getAccessToken = async () => 
{
  if (accessToken) return accessToken

  const body = new URLSearchParams(
  {
    grant_type: "client_credentials",
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET
  })

  const res = await fetch(`${AMADEUS_BASE_URL}/v1/security/oauth2/token`, 
  {
    method: "POST",
    headers: 
    {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  })

  if (!res.ok) 
  {
    throw new Error(`Failed to get access token: ${res.status}`)
  }

  const data = await res.json()
  accessToken = data.access_token
  return accessToken
}

// Convert city name to IATA code
export const resolveCityToIATA = async keyword => 
{
  if (!keyword) return null

  // If already a valid IATA code, return it
  if (/^[A-Za-z]{3}$/.test(keyword.trim())) 
  {
    return keyword.trim().toUpperCase()
  }

  const token = await getAccessToken()

  const params = new URLSearchParams(
  {
    keyword,
    subType: "CITY,AIRPORT",
    "page[limit]": 1,
    "page[offset]": 0
  })

  const res = await fetch(`${AMADEUS_BASE_URL}/v1/reference-data/locations?${params}`, 
  {
    headers: 
    {
      Authorization: `Bearer ${token}`
    }
  })

  if (!res.ok) 
  {
    console.error("Location API error:", res.status)
    return null
  }

  const data = await res.json()
  const location = data?.data?.[0]

  // Prefer IATA code
  return location?.iataCode || location?.address?.cityCode || null

}