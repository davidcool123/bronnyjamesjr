import { useState, useEffect } from 'react'

const WeatherWidget = () => {
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [city, setCity] = useState('New York')
    const [inputCity, setInputCity] = useState('')

    const fetchWeather = async (cityName) => {
        setLoading(true)
        setError(null)

        try {
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}`
            const geoResponse = await fetch(geoUrl)
            const geoData = await geoResponse.json()

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error('City not found')
            }

            const { latitude, longitude, name } = geoData.results[0]
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=mph`
            const weatherResponse = await fetch(weatherUrl)
            const weatherData = await weatherResponse.json()

            setWeather({
                city: name,
                temperature: weatherData.current_weather.temperature,
                description: getWeatherDescription(weatherData.current_weather.weathercode),
                windSpeed: weatherData.current_weather.windspeed
            })
        } catch (err) {
            setError(err.message || 'Failed to fetch weather')
        } finally {
            setLoading(false)
        }
    }

    const getWeatherDescription = (code) => {
        const weatherCodes = {
            0: 'Clear sky',
            1: 'Mainly clear',
            2: 'Partly cloudy',
            3: 'Overcast',
            45: 'Foggy',
            48: 'Depositing rime fog',
            51: 'Light drizzle',
            61: 'Slight rain',
            71: 'Slight snow',
            95: 'Thunderstorm'
        }
        return weatherCodes[code] || 'Unknown'
    }

    useEffect(() => {
        fetchWeather(city)
    }, [])

    const handleSearch = (e) => {
        e.preventDefault()
        if (inputCity.trim()) {
            setCity(inputCity)
            fetchWeather(inputCity)
            setInputCity('')
        }
    }

    return (
        <div className="weather-widget">
            {}
            <form onSubmit={handleSearch} className="weather-search">
                <input
                    type="text"
                    value={inputCity}
                    onChange={(e) => setInputCity(e.target.value)}
                    placeholder="Enter city name..."
                    className="weather-input"
                />
                <button type="submit" className="weather-search-btn">
                    Search
                </button>
            </form>

            {}
            {loading && <p className="weather-loading">Loading weather...</p>}

            {error && <p className="weather-error">Error: {error}</p>}

            {weather && !loading && (
                <div className="weather-info">
                    <h3>{weather.city}</h3>
                    <div className="weather-temp">
                        {Math.round(weather.temperature)}°F
                    </div>
                    <div className="weather-description">
                        {weather.description}
                    </div>
                    <div className="weather-wind">
                        Wind: {weather.windSpeed} mph
                    </div>
                </div>
            )}

            {}
            <button
                onClick={() => fetchWeather(city)}
                className="weather-refresh"
                disabled={loading}
            >
                Refresh
            </button>
        </div>
    )
}

export default WeatherWidget