# 📝 ReactJS Daily Task Manager

A simple, intuitive, and responsive task-management application built with **React** and **Vite**. Manage your daily tasks efficiently with a clean, modern UI.

## ✨ Features

### ✅ Core Functionality
- **Add Tasks** - Create new tasks with a simple input form
- **Mark as Complete** - Toggle tasks between completed and incomplete states
- **Delete Tasks** - Remove tasks from your list permanently
- **Live Statistics** - View real-time count of total, completed, and pending tasks
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices

### 🎨 User Experience
- Clean, modern interface with intuitive controls
- Smooth animations and transitions
- Input validation and error handling
- Character count indicator (max 100 characters)
- Empty state message when no tasks exist
- Visual feedback for completed tasks (strikethrough and color change)

## 🏗️ Project Structure

```
todo-task-app/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx          # Form for adding new tasks
│   │   ├── TaskForm.css          # Task form styling
│   │   ├── TaskList.jsx          # Container for task list
│   │   ├── TaskList.css          # Task list styling
│   │   ├── TaskItem.jsx          # Individual task component
│   │   └── TaskItem.css          # Task item styling
│   ├── App.jsx                   # Main app component with state logic
│   ├── App.css                   # App styling (header, stats, layout)
│   ├── index.css                 # Global styles
│   ├── main.jsx                  # React DOM entry point
│   └── README.md                 # This file
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
├── vite.config.js               # Vite configuration
└── .gitignore                   # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd todo-task-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 📖 How to Use

### Adding a Task
1. Enter a task title in the input field (up to 100 characters)
2. Click the **"+ Add Task"** button or press Enter
3. The task appears at the top of your list

### Completing a Task
1. Click the **checkbox** next to the task
2. The task will be visually marked as completed (strikethrough, green color)
3. Click again to mark as incomplete

### Deleting a Task
1. Click the **🗑️ (trash icon)** on the right side of the task
2. The task is permanently removed from the list

### Viewing Statistics
- **Total Tasks** - Shows the total number of tasks
- **Completed** - Shows how many tasks are marked complete
- **Pending** - Shows how many tasks are still incomplete

## 🛠️ Tech Stack

- **React 18** - UI library for building components
- **Vite** - Lightning-fast build tool and dev server
- **CSS3** - Modern styling with gradients, flexbox, and animations
- **JavaScript (ES6+)** - Modern JavaScript features

## 🎯 React Concepts Demonstrated

- **Components** - Modular, reusable UI elements (TaskForm, TaskList, TaskItem)
- **State Management** - Using `useState` hook to manage task data
- **Props** - Passing data and callbacks between components
- **Event Handling** - Form submission, checkbox toggling, button clicks
- **Conditional Rendering** - Showing/hiding UI based on task list state
- **List Rendering** - Dynamically rendering task items with `.map()`

## 💅 Styling Features

- **Gradient Background** - Purple gradient for modern look
- **Responsive Grid** - Statistics cards adapt to screen size
- **Smooth Animations** - Fade-in effects and transitions
- **Accessibility** - Proper labels, focus states, and ARIA attributes
- **Mobile-Friendly** - Optimized layouts for screens under 768px

## 🔄 State Management Flow

```
App Component (Main State)
├── tasks[] - Array of task objects
├── addTask() - Creates new task
├── toggleTaskCompletion() - Updates task.completed
└── deleteTask() - Removes task from array

Task Object Structure:
{
  id: timestamp,                    // Unique identifier
  title: string,                    // Task description
  completed: boolean,               // Completion status
  createdAt: string                // Date added
}
```

## 📱 Responsive Breakpoints

- **Desktop** (> 768px) - Full width layout with side-by-side cards
- **Tablet** (481px - 768px) - Stacked cards, adjusted padding
- **Mobile** (< 480px) - Optimized for small screens, touch-friendly buttons

## 🚀 Future Enhancement Ideas

- **Local Storage** - Persist tasks between sessions
- **Due Dates** - Add task deadlines
- **Categories/Tags** - Organize tasks by category
- **Priority Levels** - Mark tasks as high/medium/low priority
- **Search/Filter** - Find tasks quickly
- **Dark Mode** - Toggle between light and dark themes
- **Task Editing** - Modify existing task titles
- **Drag & Drop** - Reorder tasks
- **Notifications** - Get reminders for pending tasks

## 🐛 Known Limitations

- Tasks are stored in memory (cleared on page refresh)
- No user authentication or cloud sync
- Single task list per session

## 📝 Code Style

- **Component-based architecture** - Each component has a single responsibility
- **Modular CSS** - Each component has its own CSS file
- **Modern React** - Uses hooks instead of class components
- **Clean code** - Well-commented, readable code

## 🤝 Contributing

Feel free to fork, modify, and use this project for learning or as a base for your own applications!

## 📄 License

This project is open-source and available for educational purposes.

---

**Happy Task Managing! 🎉**
