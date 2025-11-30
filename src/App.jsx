import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import Lessons from './components/Lessons'
import Projects from './components/Projects'
import Resources from './components/Resources'
import Progress from './components/Progress'
import Admin from './components/Admin'
import Login from './components/Login'
import './App.css'

// Sample Data
export const initialLessons = [
  {
    id: 1,
    title: "Renewable Energy Basics",
    content: "Learn about solar, wind, and hydroelectric power. Renewable energy sources are naturally replenished and environmentally friendly alternatives to fossil fuels.",
    completed: false
  },
  {
    id: 2,
    title: "Waste Reduction Strategies", 
    content: "Discover the 3 R's: Reduce, Reuse, Recycle. Learn practical ways to minimize waste in your daily life and create a more sustainable lifestyle.",
    completed: false
  },
  {
    id: 3,
    title: "Water Conservation",
    content: "Understand the importance of water conservation and learn simple techniques to reduce water usage at home and in your community.",
    completed: false
  },
  {
    id: 4,
    title: "Sustainable Transportation",
    content: "Explore eco-friendly transportation options including cycling, public transport, electric vehicles, and carpooling to reduce carbon footprint.",
    completed: false
  }
]

export const projects = [
  {
    id: 1,
    title: "DIY Solar Phone Charger",
    description: "Build a portable solar charger using basic electronics and a small solar panel.",
    difficulty: "Beginner",
    time: "2-3 hours"
  },
  {
    id: 2,
    title: "Home Composting System",
    description: "Create a composting system to turn kitchen scraps into nutrient-rich soil.",
    difficulty: "Easy", 
    time: "1 hour setup"
  },
  {
    id: 3,
    title: "Rainwater Collection",
    description: "Design and build a simple rainwater harvesting system for garden irrigation.",
    difficulty: "Intermediate",
    time: "4-5 hours"
  },
  {
    id: 4,
    title: "Upcycled Planters",
    description: "Transform plastic bottles and containers into beautiful planters for herbs and small plants.",
    difficulty: "Easy",
    time: "30 minutes"
  }
]

export const resources = [
  {
    id: 1,
    title: "UN Sustainable Development Goals",
    description: "Official UN guide to the 17 global goals for sustainable development.",
    url: "https://sdgs.un.org/goals",
    category: "Global Initiatives"
  },
  {
    id: 2,
    title: "EPA Environmental Education", 
    description: "Educational resources from the Environmental Protection Agency.",
    url: "https://www.epa.gov/education",
    category: "Government Resources"
  },
  {
    id: 3,
    title: "Green Living Tips",
    description: "Practical tips for sustainable living and reducing environmental impact.",
    url: "#",
    category: "Lifestyle"
  },
  {
    id: 4,
    title: "Climate Change Facts",
    description: "Scientific information about climate change and its impacts.",
    url: "#", 
    category: "Science"
  }
]

function App() {
  const [lessons, setLessons] = useState(initialLessons)
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-title">🌱 EcoLearn</Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/lessons" className="nav-link">Lessons</Link>
              <Link to="/projects" className="nav-link">Projects</Link>
              <Link to="/resources" className="nav-link">Resources</Link>
              <Link to="/progress" className="nav-link">Progress</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link admin-link">Admin</Link>
              )}
              <div className="user-info">
                <span>Welcome, {user.name}!</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home lessons={lessons} user={user} />} />
          <Route path="/lessons" element={<Lessons lessons={lessons} setLessons={setLessons} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/progress" element={<Progress lessons={lessons} />} />
          {user.role === 'admin' && (
            <Route path="/admin" element={<Admin lessons={lessons} setLessons={setLessons} />} />
          )}
        </Routes>
      </div>
    </Router>
  )
}

export default App