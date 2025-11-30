// Sample Data
let lessons = [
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
];

const projects = [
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
];

const resources = [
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
];

let currentLessonId = null;

// Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Remove active class from nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Add active class to clicked nav link
    event.target.classList.add('active');
    
    // Load page content
    switch(pageId) {
        case 'home':
            loadHome();
            break;
        case 'lessons':
            loadLessons();
            break;
        case 'projects':
            loadProjects();
            break;
        case 'resources':
            loadResources();
            break;
        case 'progress':
            loadProgress();
            break;
        case 'admin':
            loadAdmin();
            break;
    }
}

// Load Home Page
function loadHome() {
    const totalLessons = lessons.length;
    const completedLessons = lessons.filter(lesson => lesson.completed).length;
    const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    
    document.getElementById('total-lessons').textContent = totalLessons;
    document.getElementById('completed-lessons').textContent = completedLessons;
    document.getElementById('progress-percent').textContent = progressPercent + '%';
}

// Load Lessons Page
function loadLessons() {
    const lessonsGrid = document.getElementById('lessons-grid');
    lessonsGrid.innerHTML = '';
    
    lessons.forEach(lesson => {
        const lessonCard = document.createElement('div');
        lessonCard.className = `card ${lesson.completed ? 'completed' : ''}`;
        lessonCard.innerHTML = `
            <h3>${lesson.title}</h3>
            <p>${lesson.content.substring(0, 100)}...</p>
            <button onclick="openLessonModal(${lesson.id})" class="btn-primary">
                ${lesson.completed ? 'Review' : 'Start'} Lesson
            </button>
            <div style="margin-top: 1rem;">
                <span style="color: ${lesson.completed ? '#4caf50' : '#999'};">
                    ${lesson.completed ? '✓ Completed' : '○ Not Started'}
                </span>
            </div>
        `;
        lessonsGrid.appendChild(lessonCard);
    });
}

// Load Projects Page
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'card';
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div style="margin-top: 1rem;">
                <span style="background: #e3f2fd; padding: 0.25rem 0.5rem; border-radius: 15px; font-size: 0.8rem;">
                    ${project.difficulty}
                </span>
                <span style="background: #f3e5f5; padding: 0.25rem 0.5rem; border-radius: 15px; font-size: 0.8rem; margin-left: 0.5rem;">
                    ${project.time}
                </span>
            </div>
            <button class="btn-primary" style="margin-top: 1rem;">Start Project</button>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// Load Resources Page
function loadResources() {
    const resourcesList = document.getElementById('resources-list');
    resourcesList.innerHTML = '';
    
    resources.forEach(resource => {
        const resourceItem = document.createElement('div');
        resourceItem.className = 'resource-item';
        resourceItem.innerHTML = `
            <h4>${resource.title}</h4>
            <p>${resource.description}</p>
            <div style="margin-top: 0.5rem;">
                <span style="background: #e8f5e8; padding: 0.25rem 0.5rem; border-radius: 10px; font-size: 0.8rem;">
                    ${resource.category}
                </span>
            </div>
            <a href="${resource.url}" target="_blank" style="display: inline-block; margin-top: 0.5rem;">
                Learn More →
            </a>
        `;
        resourcesList.appendChild(resourceItem);
    });
}

// Load Progress Page
function loadProgress() {
    const totalLessons = lessons.length;
    const completedLessons = lessons.filter(lesson => lesson.completed).length;
    const progressPercent = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
    
    document.getElementById('progress-fill').style.width = progressPercent + '%';
    document.getElementById('progress-text').textContent = `${completedLessons} of ${totalLessons} lessons completed`;
    
    const completedList = document.getElementById('completed-lessons-list');
    completedList.innerHTML = '<h3>Completed Lessons</h3>';
    
    const completed = lessons.filter(lesson => lesson.completed);
    if (completed.length === 0) {
        completedList.innerHTML += '<p>No lessons completed yet. Start learning!</p>';
    } else {
        completed.forEach(lesson => {
            const lessonItem = document.createElement('div');
            lessonItem.className = 'card';
            lessonItem.innerHTML = `
                <h4>✓ ${lesson.title}</h4>
                <p>Completed successfully!</p>
            `;
            completedList.appendChild(lessonItem);
        });
    }
}

// Load Admin Page
function loadAdmin() {
    loadAdminLessons();
}

function loadAdminLessons() {
    const adminList = document.getElementById('admin-lessons-list');
    adminList.innerHTML = '';
    
    lessons.forEach(lesson => {
        const lessonItem = document.createElement('div');
        lessonItem.className = 'lesson-item';
        lessonItem.innerHTML = `
            <div>
                <h4>${lesson.title}</h4>
                <p>${lesson.content.substring(0, 50)}...</p>
            </div>
            <div class="lesson-actions">
                <button onclick="deleteLesson(${lesson.id})" class="btn-delete">Delete</button>
            </div>
        `;
        adminList.appendChild(lessonItem);
    });
}

// Lesson Modal Functions
function openLessonModal(lessonId) {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    currentLessonId = lessonId;
    document.getElementById('modal-title').textContent = lesson.title;
    document.getElementById('modal-content').textContent = lesson.content;
    
    const completeBtn = document.getElementById('complete-btn');
    completeBtn.textContent = lesson.completed ? 'Mark Incomplete' : 'Mark Complete';
    completeBtn.style.background = lesson.completed ? '#ff6b6b' : '#4caf50';
    
    document.getElementById('lesson-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('lesson-modal').style.display = 'none';
    currentLessonId = null;
}

function toggleComplete() {
    if (!currentLessonId) return;
    
    const lesson = lessons.find(l => l.id === currentLessonId);
    if (lesson) {
        lesson.completed = !lesson.completed;
        closeModal();
        
        // Refresh current page
        const activePage = document.querySelector('.page.active').id;
        showPage(activePage);
    }
}

// Admin Functions
document.getElementById('lesson-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('lesson-title').value;
    const content = document.getElementById('lesson-content').value;
    
    if (title && content) {
        const newLesson = {
            id: Math.max(...lessons.map(l => l.id)) + 1,
            title: title,
            content: content,
            completed: false
        };
        
        lessons.push(newLesson);
        
        // Clear form
        document.getElementById('lesson-title').value = '';
        document.getElementById('lesson-content').value = '';
        
        // Refresh admin lessons list
        loadAdminLessons();
        
        alert('Lesson added successfully!');
    }
});

function deleteLesson(lessonId) {
    if (confirm('Are you sure you want to delete this lesson?')) {
        lessons = lessons.filter(l => l.id !== lessonId);
        loadAdminLessons();
        alert('Lesson deleted successfully!');
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('lesson-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadHome();
});