# 101136881_comp3123_labtest2

Simple weather dashboard built with **React** for COMP3123 Lab Test 2.

## Features

- Search weather by city name (e.g., Toronto, London, Tokyo)
- Current temperature in Celsius
- Weather condition and description
- Weather icon from OpenWeatherMap
- Extra details: feels like, humidity, pressure, wind, clouds
- Basic modern UI using custom CSS
- Uses React hooks (`useState`, `useEffect`) and props between components

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root based on `.env.example`:

```bash
REACT_APP_WEATHER_API_KEY=YOUR_API_KEY_HERE
```

3. Run the app:

```bash
npm start
```

4. Open http://localhost:3000 in your browser.

## API

This project uses the **OpenWeatherMap** current weather endpoint:

```text
https://api.openweathermap.org/data/2.5/weather?q={CITY_NAME}&appid={API_KEY}&units=metric
```

## Screenshots

Add your screenshots in your lab report DOCX/PDF as required by the assignment.
