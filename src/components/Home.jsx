import React from 'react'
import { Link } from 'react-router-dom'

function Home({ lessons, user }) {
  const totalLessons = lessons.length
  const completedLessons = lessons.filter(lesson => lesson.completed).length
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Continue your sustainable living journey. Discover eco-friendly practices and track your environmental impact.</p>
        <Link to="/lessons" className="btn-primary">
          {completedLessons > 0 ? 'Continue Learning' : 'Start Learning'}
        </Link>
      </div>
      
      <div className="stats">
        <div className="stat-card">
          <h3>{totalLessons}</h3>
          <p>Total Lessons</p>
        </div>
        <div className="stat-card">
          <h3>{completedLessons}</h3>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <h3>{progressPercent}%</h3>
          <p>Progress</p>
        </div>
      </div>
    </div>
  )
}

export default Home