import React, { useState } from 'react'
import './Login.css'

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')

  // Demo users for testing
  const demoUsers = [
    { email: 'admin@ecolearn.com', password: 'admin123', name: 'Admin User', role: 'admin' },
    { email: 'user@ecolearn.com', password: 'user123', name: 'Student User', role: 'user' }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (isLogin) {
      // Login logic
      const user = demoUsers.find(u => 
        u.email === formData.email && u.password === formData.password
      )
      
      if (user) {
        onLogin(user)
      } else {
        setError('Invalid email or password')
      }
    } else {
      // Registration logic
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        return
      }
      
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters')
        return
      }
      
      // Create new user
      const newUser = {
        email: formData.email,
        name: formData.name,
        role: 'user'
      }
      
      onLogin(newUser)
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setFormData({
      email: '',
      password: '',
      name: '',
      confirmPassword: ''
    })
    setError('')
  }

  const loginWithDemo = (userType) => {
    const user = demoUsers.find(u => u.role === userType)
    if (user) {
      onLogin(user)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🌱 EcoLearn</h1>
          <h2>{isLogin ? 'Welcome Back' : 'Join EcoLearn'}</h2>
          <p>Learn sustainable living practices</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="Enter your password"
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                placeholder="Confirm your password"
              />
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={toggleMode} className="toggle-btn">
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>

        <div className="demo-section">
          <p className="demo-title">Quick Demo Access:</p>
          <div className="demo-buttons">
            <button 
              onClick={() => loginWithDemo('admin')} 
              className="demo-btn admin-demo"
            >
              Admin Demo
            </button>
            <button 
              onClick={() => loginWithDemo('user')} 
              className="demo-btn user-demo"
            >
              Student Demo
            </button>
          </div>
          <p className="demo-info">
            Admin: admin@ecolearn.com / admin123<br/>
            Student: user@ecolearn.com / user123
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login