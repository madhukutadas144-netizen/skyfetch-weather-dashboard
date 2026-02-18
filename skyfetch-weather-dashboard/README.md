# SkyFetch - Weather Dashboard 🌤️

A beautiful, responsive weather dashboard application built with vanilla JavaScript, featuring real-time weather data, 5-day forecasts, and persistent search history.

## 🚀 Features

### Core Features
- **Current Weather Display** - Real-time temperature, conditions, and weather icons
- **5-Day Forecast** - Beautiful card-based forecast display with weather icons
- **City Search** - Search any city worldwide with autocomplete support
- **Error Handling** - User-friendly error messages for invalid cities and API issues
- **Loading States** - Visual feedback during data fetching

### Data Persistence
- **Recent Searches** - Save up to 5 most recent city searches
- **Clickable History** - One-click access to previously searched cities
- **Auto-load** - Automatically loads last searched city on page refresh
- **Clear History** - Option to clear all saved searches

### User Experience
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Dark Theme** - Beautiful gradient background with modern UI
- **Smooth Animations** - Transitions and hover effects for better UX
- **Real-time Updates** - Simultaneous API calls for weather and forecast

## 🛠️ Technical Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **APIs:** OpenWeatherMap API
- **HTTP Client:** Axios
- **Storage:** localStorage
- **Architecture:** Object-Oriented Programming (OOP) with Prototypal Inheritance
- **Deployment:** Vercel

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Free OpenWeatherMap API key from [openweathermap.org](https://openweathermap.org/api)

## 🔧 Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/madhukutadas144-netizen/skyfetch-weather-dashboard.git
   cd skyfetch-weather-dashboard
   ```

2. **Get Your API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key

3. **Add Your API Key**
   - Option 1: Click "Advanced: Add API Key" in the app and paste your key
   - Option 2: Edit `app.js` and replace `'YOUR_API_KEY_HERE'` with your actual key

4. **Run the Application**
   - Open `index.html` in your browser, or
   - Use a local server: `python -m http.server 8000` then visit `http://localhost:8000`

## 🎯 How to Use

1. **Search for a City**
   - Type a city name in the search box
   - Press Enter or click the Search button
   - View current weather and 5-day forecast

2. **Access Recent Searches**
   - Automatically saved after each search
   - Click any recent city button to reload its weather
   - Stored in browser's localStorage

3. **Manage Search History**
   - View up to 5 most recent searches
   - Clear all history with the "Clear History" button
   - Latest searches appear at the top

4. **Set API Key** (Optional)
   - Click "Advanced: Add API Key" section
   - Enter your OpenWeatherMap API key
   - Automatically saved for future sessions

## 🏗️ Project Structure

```
skyfetch-weather-dashboard/
├── index.html          # HTML structure
├── style.css           # Styling and responsive design
├── app.js              # JavaScript logic (OOP)
├── README.md           # Documentation
└── .gitignore          # Git ignore rules
```

## 💻 Code Architecture

### WeatherApp Constructor
- Centralized object storing all DOM references and state
- Constructor function for OOP approach

### Prototype Methods
- `init()` - Initialize event listeners and load saved data
- `handleSearch()` - Process user search input
- `getWeather(city)` - Fetch current weather & forecast (Promise.all)
- `displayWeather(data)` - Render current weather
- `displayForecast(forecasts)` - Render 5-day forecast
- `saveRecentSearch(city)` - Save to localStorage
- `loadRecentSearches()` - Load from localStorage
- `displayRecentSearches()` - Render search history buttons
- `loadLastCity()` - Auto-load on page refresh
- `clearHistory()` - Clear all saved searches

### Key Features
- **Promise.all()** - Fetch multiple APIs simultaneously
- **Async/Await** - Clean asynchronous code handling
- **localStorage** - Data persistence across sessions
- **Responsive CSS Grid** - Mobile-first design approach

## 🚀 Deployment

Deployed on **Vercel** for production:

### Vercel Deployment Steps
1. Push code to GitHub
2. Connect GitHub repository to Vercel
3. Automatic deployments on each push
4. Live URL: `https://skyfetch-weather-dashboard.vercel.app`

### Environment Variables (Optional)
- Create `.env.local` file with API key
- Set `REACT_APP_API_KEY=your_key_here`
- Never commit sensitive keys to repository

## 🧪 Testing

### Tested Scenarios
- ✅ Search 5+ different cities
- ✅ Recent searches save correctly
- ✅ Click recent search loads weather
- ✅ Page refresh auto-loads last city
- ✅ Clear history removes all data
- ✅ Responsive on mobile (480px)
- ✅ Responsive on tablet (768px)
- ✅ Works on desktop (1024px+)
- ✅ API error handling
- ✅ No console errors

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| Mobile  | ✅ Full |

## 🐛 Troubleshooting

### API Key Not Working
- Verify key from OpenWeatherMap dashboard
- Check key has appropriate permissions
- Ensure rate limits not exceeded

### Weather Not Loading
- Check internet connection
- Verify city name spelling
- Check browser console for errors (F12)
- Clear localStorage: `localStorage.clear()`

### Recent Searches Not Saving
- Check if localStorage is enabled
- Browser might be in private/incognito mode
- Clear browser cache and try again

## 📚 Learning Resources

- [MDN: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [JavaScript Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [localStorage Reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [Prototypal Inheritance](https://javascript.info/prototype-inheritance)

## 🎓 Concepts Covered

### JavaScript Fundamentals
- Variables and data types
- Objects and arrays
- Functions and scope
- Array methods (map, filter, forEach)

### Advanced JavaScript
- Prototypal inheritance
- Constructor functions
- Async/Await patterns
- Promise.all() for concurrent operations
- Error handling and try/catch

### APIs & Web Services
- RESTful API integration
- HTTP requests with Axios
- JSON parsing and manipulation
- Error response handling

### DOM & Browser APIs
- DOM manipulation
- Event listeners and handlers
- localStorage for persistence
- Responsive design with media queries

### Developer Tools
- Git version control
- GitHub collaboration
- Vercel deployment
- Browser DevTools (Console, Network)

## 🔮 Future Enhancements

- [ ] Geolocation to detect user's city automatically
- [ ] Temperature unit toggle (°C/°F)
- [ ] Weather alerts and warnings
- [ ] Hourly forecast display
- [ ] Weather maps integration
- [ ] Dark/light mode toggle
- [ ] Additional weather details (humidity, wind speed, pressure)
- [ ] PWA features (offline support, installable)
- [ ] Email weather notifications
- [ ] Integration with weather alerts API

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Madhu Kutadas**

- GitHub: [@madhukutadas144-netizen](https://github.com/madhukutadas144-netizen)
- Repository: [SkyFetch Weather Dashboard](https://github.com/madhukutadas144-netizen/skyfetch-weather-dashboard)

## 🙏 Acknowledgments

- OpenWeatherMap API for weather data
- Kalvium for project guidance
- All contributors and testers

## 📞 Support

For issues or questions:
1. Check existing GitHub issues
2. Review the troubleshooting section
3. Open a new GitHub issue with details

---

**Built with ❤️ for learning JavaScript and Web Development**

### Quick Stats
- 📁 Files: 5 (HTML, CSS, JS, README, .gitignore)
- 📝 Lines of Code: ~500+
- ⏱️ Development Time: 4 sessions (3-4 hours total)
- 🎯 Concepts Learned: 15+ JavaScript concepts
- 🚀 Deployment: Vercel

---

**Version:** 1.0.0  
**Last Updated:** February 2026