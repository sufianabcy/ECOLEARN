import React from 'react'

function Progress({ lessons }) {
  const totalLessons = lessons.length
  const completedLessons = lessons.filter(lesson => lesson.completed).length
  const progressPercent = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0
  const completed = lessons.filter(lesson => lesson.completed)

  return (
    <div className="container">
      <h2>Your Progress</h2>
      
      <div className="progress-container">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <p>{completedLessons} of {totalLessons} lessons completed</p>
      </div>

      <div>
        <h3>Completed Lessons</h3>
        {completed.length === 0 ? (
          <div className="card">
            <p>No lessons completed yet. Start learning!</p>
          </div>
        ) : (
          <div className="grid">
            {completed.map(lesson => (
              <div key={lesson.id} className="card completed">
                <h4>✓ {lesson.title}</h4>
                <p>Completed successfully!</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Progress