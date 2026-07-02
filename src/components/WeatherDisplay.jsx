import React from 'react'
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Snowflake, 
  CloudLightning, 
  Wind,
  Droplets
} from 'lucide-react'

const WeatherDisplay = ({ weatherData }) => {
  const weather = weatherData.weather[0]
  const main = weatherData.main
  const temp = Math.round(main.temp)
  const feelsLike = Math.round(main.feels_like)
  const humidity = main.humidity
  const windSpeed = Math.round(weatherData.wind.speed * 3.6) // Convert to km/h

  const getWeatherIcon = () => {
    const iconSize = 120
    const weatherMain = weather.main.toLowerCase()

    switch (weatherMain) {
      case 'rain':
        return (
          <div className="relative">
            <CloudRain size={iconSize} className="text-blue-400 animate-bounce-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <Droplets 
                    key={i} 
                    size={20} 
                    className="text-blue-300 animate-rain"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      case 'drizzle':
        return (
          <div className="relative">
            <CloudRain size={iconSize} className="text-gray-400 animate-float" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex gap-2">
                {[...Array(2)].map((_, i) => (
                  <Droplets 
                    key={i} 
                    size={15} 
                    className="text-gray-300 animate-rain"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      case 'thunderstorm':
        return (
          <div className="relative">
            <CloudLightning size={iconSize} className="text-yellow-400 animate-pulse-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Droplets size={25} className="text-blue-400 animate-rain" />
            </div>
          </div>
        )
      case 'snow':
        return (
          <div className="relative">
            <Snowflake size={iconSize} className="text-white animate-spin-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex gap-3">
                {[...Array(4)].map((_, i) => (
                  <Snowflake 
                    key={i} 
                    size={15} 
                    className="text-blue-200 animate-float"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      case 'clouds':
        return (
          <div className="relative">
            <Cloud size={iconSize} className="text-gray-300 animate-float" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Cloud size={60} className="text-gray-400 animate-cloud opacity-50" />
            </div>
          </div>
        )
      case 'clear':
        return (
          <div className="relative">
            <Sun size={iconSize} className="text-yellow-400 animate-spin-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-yellow-300/30 rounded-full blur-2xl animate-pulse-slow" />
            </div>
          </div>
        )
      case 'mist':
      case 'fog':
      case 'haze':
        return (
          <div className="relative">
            <Cloud size={iconSize} className="text-gray-400 animate-float opacity-70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Wind size={40} className="text-gray-300 animate-pulse-slow" />
            </div>
          </div>
        )
      default:
        return <Cloud size={iconSize} className="text-gray-400 animate-float" />
    }
  }

  const getBackgroundImage = () => {
    const weatherMain = weather.main.toLowerCase()
    
    switch (weatherMain) {
      case 'rain':
      case 'drizzle':
      case 'thunderstorm':
        return 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800&q=80")'
      case 'clear':
        return 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80")'
      case 'snow':
        return 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&q=80")'
      case 'clouds':
        return 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&q=80")'
      case 'mist':
      case 'fog':
      case 'haze':
        return 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1485217988980-11786ced9454?w=800&q=80")'
      default:
        return 'none'
    }
  }

  return (
    <div 
      className="animate-fade-in rounded-2xl overflow-hidden"
      style={{
        backgroundImage: getBackgroundImage(),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="bg-black/30 backdrop-blur-sm p-6">
        <div className="flex flex-col items-center mb-8">
          {getWeatherIcon()}
          <h2 className="text-3xl font-bold text-white mt-4 capitalize drop-shadow-lg">
            {weather.description}
          </h2>
          <p className="text-6xl font-bold text-white mt-2 drop-shadow-lg">
            {temp}°C
          </p>
          <p className="text-white/80 mt-1">
            Feels like {feelsLike}°C
          </p>
          <p className="text-white/60 text-sm mt-1">
            {weatherData.name}, {weatherData.sys.country}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 text-center border border-pink-500/30">
            <Droplets className="mx-auto mb-2 text-blue-300" size={24} />
            <p className="text-white/60 text-sm">Humidity</p>
            <p className="text-white font-semibold">{humidity}%</p>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 text-center border border-pink-500/30">
            <Wind className="mx-auto mb-2 text-gray-300" size={24} />
            <p className="text-white/60 text-sm">Wind</p>
            <p className="text-white font-semibold">{windSpeed} km/h</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherDisplay
