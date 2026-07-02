import React, { useState, useEffect } from 'react'
import WeatherDisplay from './components/WeatherDisplay'

function App() {
  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)

   // Free OpenWeatherMap API key
  const API_KEY = import.meta.env.VITE_API_KEY
  const fetchWeather = async (e) => {
    e.preventDefault()
    if (!city.trim()) return

    setLoading(true)
    setError('')
    setWeatherData(null)
    setShowSuggestions(false)

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      const data = await response.json()

      if (data.cod === 200) {
        setWeatherData(data)
      } else {
        setError('City not found. Please try again.')
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fetchCitySuggestions = async (query) => {
    if (query.length < 2) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
      )
      const data = await response.json()
      setSuggestions(data)
      setShowSuggestions(true)
    } catch (err) {
      setSuggestions([])
    }
  }

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (city.trim()) {
        fetchCitySuggestions(city)
      } else {
        setSuggestions([])
        setShowSuggestions(false)
      }
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [city])

  const handleCitySelect = (selectedCity) => {
    setCity(`${selectedCity.name}, ${selectedCity.country}`)
    setShowSuggestions(false)
  }

  const getBackgroundGradient = () => {
    if (!weatherData) return 'from-gray-900 via-purple-900 to-gray-900'
    
    const weatherMain = weatherData.weather[0].main.toLowerCase()
    
    switch (weatherMain) {
      case 'rain':
      case 'drizzle':
      case 'thunderstorm':
        return 'from-gray-900 via-blue-900 to-gray-800'
      case 'clear':
        return 'from-gray-900 via-orange-900 to-yellow-900'
      case 'snow':
        return 'from-gray-900 via-blue-100 to-gray-200'
      case 'clouds':
        return 'from-gray-900 via-gray-700 to-gray-800'
      case 'mist':
      case 'fog':
      case 'haze':
        return 'from-gray-900 via-gray-600 to-gray-800'
      default:
        return 'from-gray-900 via-purple-900 to-gray-900'
    }
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} flex items-center justify-center p-4 transition-all duration-1000`}>
      <div className="w-full max-w-md">
        <div className="bg-black/40 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-pink-500/30">
          <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">
            Weather App
          </h1>
          
          <form onSubmit={fetchWeather} className="mb-8 relative">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter city name..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/90 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all border border-gray-700"
                />
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800/95 backdrop-blur-lg rounded-xl shadow-xl border border-pink-500/30 z-10 max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        onClick={() => handleCitySelect(suggestion)}
                        className="px-4 py-3 hover:bg-pink-500/20 cursor-pointer transition-colors border-b border-gray-700 last:border-b-0"
                      >
                        <p className="text-white font-medium">
                          {suggestion.name}
                          {suggestion.state && `, ${suggestion.state}`}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {suggestion.country}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white font-semibold rounded-xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg border border-pink-400/50"
              >
                {loading ? '...' : 'Search'}
              </button>
            </div>
          </form>

          {error && (
            <div className="bg-red-500/80 text-white px-4 py-3 rounded-xl mb-6 text-center animate-pulse">
              {error}
            </div>
          )}

          {weatherData && <WeatherDisplay weatherData={weatherData} />}
        </div>
      </div>
    </div>
  )
}

export default App
