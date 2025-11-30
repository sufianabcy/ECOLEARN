import React, { useState } from 'react'

function Lessons({ lessons, setLessons }) {
  const [selectedLesson, setSelectedLesson] = useState(null)

  const openLessonModal = (lesson) => {
    setSelectedLesson(lesson)
  }

  const closeModal = () => {
    setSelectedLesson(null)
  }

  const toggleComplete = () => {
    if (!selectedLesson) return
    
    setLessons(prevLessons => 
      prevLessons.map(lesson => 
        lesson.id === selectedLesson.id 
          ? { ...lesson, completed: !lesson.completed }
          : lesson
      )
    )
    
    setSelectedLesson(prev => ({ ...prev, completed: !prev.completed }))
  }

  return (
    <div className="container">
      <h2>Sustainability Lessons</h2>
      <div className="grid">
        {lessons.map(lesson => (
          <div key={lesson.id} className={`card ${lesson.completed ? 'completed' : ''}`}>
            <h3>{lesson.title}</h3>
            <p>{lesson.content.substring(0, 100)}...</p>
            <button 
              onClick={() => openLessonModal(lesson)} 
              className="btn-primary"
            >
              {lesson.completed ? 'Review' : 'Start'} Lesson
            </button>
            <div style={{ marginTop: '1rem' }}>
              <span style={{ color: lesson.completed ? '#4caf50' : '#999' }}>
                {lesson.completed ? '✓ Completed' : '○ Not Started'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedLesson && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={closeModal}>&times;</button>
            <h2>{selectedLesson.title}</h2>
            <p>{selectedLesson.content}</p>
            <button 
              className="btn-primary" 
              onClick={toggleComplete}
              style={{ 
                background: selectedLesson.completed ? '#ff6b6b' : '#4caf50',
                marginTop: '1rem'
              }}
            >
              {selectedLesson.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Lessons