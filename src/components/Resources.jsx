import React from 'react'
import { resources } from '../App'

function Resources() {
  return (
    <div className="container">
      <h2>Learning Resources</h2>
      <div className="resources-container">
        {resources.map(resource => (
          <div key={resource.id} className="resource-item">
            <h4>{resource.title}</h4>
            <p>{resource.description}</p>
            <div style={{ marginTop: '0.5rem' }}>
              <span className="badge">{resource.category}</span>
            </div>
            <a 
              href={resource.url} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ display: 'inline-block', marginTop: '0.5rem' }}
            >
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Resources