# Sustainable Living Education Platform

A full-stack web application that educates students about sustainable living practices through interactive lessons, project ideas, and resources.

## Features

### User Features
- 📚 **Interactive Lessons**: Learn about renewable energy, waste reduction, water conservation, and sustainable transportation
- 🛠️ **Eco Projects**: Hands-on projects like DIY solar chargers and composting systems
- 📖 **Learning Resources**: Curated links to environmental education materials
- 📊 **Progress Tracking**: Monitor your learning journey and completed lessons

### Admin Features
- ➕ **Add Lessons**: Create new educational content
- 🗑️ **Delete Lessons**: Remove outdated content
- 📈 **User Engagement**: Track learning progress

## Pages

1. **Home** - Overview with progress statistics
2. **Lessons** - Interactive sustainability lessons
3. **Projects** - DIY eco-friendly project ideas
4. **Resources** - External learning materials
5. **Progress** - Personal learning tracker
6. **Admin Panel** - Content management (CRUD operations)

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Data Storage**: In-memory JavaScript arrays (no database required)
- **Styling**: Custom CSS with responsive design
- **Architecture**: Single Page Application (SPA)

## Installation & Setup

1. **Clone or download** this repository
2. **Navigate** to the project folder
3. **Open** `index.html` in your web browser

### Option 1: Direct File Opening
```bash
# Simply double-click index.html or
# Right-click index.html → Open with → Your Browser
```

### Option 2: Local Server (Recommended)
```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx http-server

# Then open: http://localhost:8000
```

## File Structure

```
HACKTHON/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── README.md           # This file
└── .gitignore         # Git ignore rules
```

## Usage Instructions

### For Students (Users)
1. **Start Learning**: Click "Start Learning" on the home page
2. **Take Lessons**: Click on any lesson card to read content
3. **Mark Complete**: Use the "Mark Complete" button in lesson modals
4. **Track Progress**: Visit the Progress page to see your achievements
5. **Explore Projects**: Check out DIY eco-friendly projects
6. **Access Resources**: Browse external learning materials

### For Administrators
1. **Access Admin Panel**: Click "Admin" in the navigation
2. **Add New Lessons**: Fill out the form with title and content
3. **Manage Content**: Delete lessons using the delete button
4. **Monitor Engagement**: View lesson completion statistics

## Sample Data Included

### Lessons
- Renewable Energy Basics
- Waste Reduction Strategies  
- Water Conservation
- Sustainable Transportation

### Projects
- DIY Solar Phone Charger
- Home Composting System
- Rainwater Collection
- Upcycled Planters

### Resources
- UN Sustainable Development Goals
- EPA Environmental Education
- Green Living Tips
- Climate Change Facts

## Customization

### Adding New Content
Edit the arrays in `script.js`:
- `lessons[]` - Add new educational content
- `projects[]` - Add new project ideas
- `resources[]` - Add new learning resources

### Styling Changes
Modify `styles.css` to change:
- Colors and themes
- Layout and spacing
- Responsive breakpoints
- Animations and effects

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please create an issue in the GitHub repository.

---

**Happy Learning! 🌱**