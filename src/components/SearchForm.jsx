import { useState } from "react"

const SearchForm = ({ onSearch, loading }) => 
{
  const [formData, setFormData] = useState(
  {
    origin: "",
    destination: "",
    departureDate: ""
  })

  const [errors, setErrors] = useState({})

  const handleInputChange = e => 
  {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    if (errors[name]) 
    {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  const isValidLocation = value => 
  {
    // Allow letters, spaces, and hyphens (e.g. New York, Ho-Chi-Minh)
    return /^[A-Za-z\s-]{2,}$/.test(value.trim())
  }

  const validateForm = () => 
  {
    const newErrors = {}

    if (!formData.origin.trim()) 
    {
      newErrors.origin = "Origin is required"
    } 
    else if (!isValidLocation(formData.origin)) 
    {
      newErrors.origin = "Enter a city name or airport code"
    }

    if (!formData.destination.trim()) 
    {
      newErrors.destination = "Destination is required"
    } 
    else if (!isValidLocation(formData.destination)) 
    {
      newErrors.destination = "Enter a city name or airport code"
    }

    if (formData.origin.trim().toLowerCase() === formData.destination.trim().toLowerCase()) 
    {
      newErrors.destination = "Destination must be different from origin"
    }

    if (!formData.departureDate) 
    {
      newErrors.departureDate = "Departure date is required"
    } 
    else 
    {
      const departureDate = new Date(formData.departureDate)
      if (departureDate < new Date().setHours(0, 0, 0, 0)) 
      {
        newErrors.departureDate = "Departure date cannot be in the past"
      }
    }

    setErrors(newErrors)

    setTimeout(() => 
    {
      setErrors({})  
    }, 3000);
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = e => 
  {
    e.preventDefault()

    if (validateForm()) 
    {
      onSearch({origin: formData.origin.trim(), destination: formData.destination.trim(), departureDate: formData.departureDate })
    }
  }

  const handleSwapLocations = () => 
  {
    setFormData(prev => ({origin: prev.destination, destination: prev.origin, departureDate: prev.departureDate}))

    // Clear any destination-related errors
    if (errors.destination) 
    {
      setErrors(prev => 
      {
        const newErrors = { ...prev }
        delete newErrors.destination
        return newErrors
      })
    }
  }

  const getMinDate = () => 
  {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-wrap flex-col md:flex-row gap-4 md:items-end">
      {/* Origin */}
      <div className="flex flex-col flex-1 min-w-40">
        <label className="text-xs font-semibold text-slate-500 mb-1 uppercase">From</label>
        <input name="origin" value={formData.origin} onChange={handleInputChange} placeholder="City or airport (e.g. London, JFK)" disabled={loading} className={`w-full border-2 rounded-xl px-4 py-2.5 ${errors.origin ? "border-red-500" : "border-slate-200 focus:border-indigo-500"}`} />
        {errors.origin && <p className="text-xs text-red-500 mt-1">{errors.origin}</p>}
      </div>

      {/* Swap Button */}
      <div className="hidden md:flex items-center justify-center">
        <button type="button" onClick={handleSwapLocations} className="p-2 rounded-full hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500" disabled={loading} title="Swap locations">
          <svg className="w-7 h-6 text-slate-400 hover:text-indigo-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        </button>
      </div>

      {/* Destination */}
      <div className="flex flex-col flex-1 min-w-40">
        <label className="text-xs font-semibold text-slate-500 mb-1 uppercase">To</label>
        <input name="destination" value={formData.destination} onChange={handleInputChange} placeholder="City or airport (e.g. Nairobi, NBO)" disabled={loading} className={`w-full border-2 rounded-xl px-4 py-2.5 ${errors.destination ? "border-red-500"  : "border-slate-200 focus:border-indigo-500"}`}/>
        {errors.destination && <p className="text-xs text-red-500 mt-1">{errors.destination}</p>}
      </div>

      {/* Departure */}
      <div className="flex flex-col flex-1 min-w-40">
        <label className="text-xs font-semibold text-slate-500 mb-1 uppercase">Departure</label>
        <input type="date" name="departureDate" min={getMinDate()} value={formData.departureDate} onChange={handleInputChange} disabled={loading} className={`w-full border-2 ${errors.departureDate ? "border-red-500"  : "border-slate-200 focus:border-indigo-500"} rounded-xl px-4 py-2.5`} />
        {errors.departureDate && <p className="text-xs text-red-500 mt-1">{errors.departureDate}</p>}
      </div>

      <button type="submit" disabled={loading} className="ml-auto px-8 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold disabled:bg-slate-400 w-full md:w-auto hover:bg-indigo-700 transition-colors">
        {
          loading 
          ? 
            "Searching..." 
          : 
            "Search flights"
        }
      </button>
    </form>
  )
}

export default SearchForm