import React from 'react'
import { projects } from '../App'

function Projects() {
  return (
    <div className="container">
      <h2>Eco Projects</h2>
      <div className="grid">
        {projects.map(project => (
          <div key={project.id} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div style={{ marginTop: '1rem' }}>
              <span className="badge difficulty">{project.difficulty}</span>
              <span className="badge time">{project.time}</span>
            </div>
            <button className="btn-primary" style={{ marginTop: '1rem' }}>
              Start Project
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects