import React, { useState } from 'react'

function Admin({ lessons, setLessons }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (title && content) {
      const newLesson = {
        id: Math.max(...lessons.map(l => l.id)) + 1,
        title: title,
        content: content,
        completed: false
      }
      
      setLessons(prevLessons => [...prevLessons, newLesson])
      
      // Clear form
      setTitle('')
      setContent('')
      
      alert('Lesson added successfully!')
    }
  }

  const deleteLesson = (lessonId) => {
    if (window.confirm('Are you sure you want to delete this lesson?')) {
      setLessons(prevLessons => prevLessons.filter(l => l.id !== lessonId))
      alert('Lesson deleted successfully!')
    }
  }

  return (
    <div className="container">
      <h2>Admin Panel</h2>
      
      <div className="admin-section">
        <h3>Add New Lesson</h3>
        <form onSubmit={handleSubmit} className="lesson-form">
          <input
            type="text"
            placeholder="Lesson Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Lesson Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">Add Lesson</button>
        </form>
      </div>

      <div className="admin-section">
        <h3>Manage Lessons</h3>
        {lessons.map(lesson => (
          <div key={lesson.id} className="lesson-item">
            <div>
              <h4>{lesson.title}</h4>
              <p>{lesson.content.substring(0, 50)}...</p>
            </div>
            <div className="lesson-actions">
              <button 
                onClick={() => deleteLesson(lesson.id)} 
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Admin