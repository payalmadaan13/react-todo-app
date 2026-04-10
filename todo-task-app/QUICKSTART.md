# 🚀 Quick Start Guide

## 1️⃣ Install Dependencies
```bash
npm install
```

## 2️⃣ Run Development Server
```bash
npm run dev
```

## 3️⃣ Open in Browser
Navigate to: **http://localhost:5173**

## 📋 What You Can Do

✅ **Add a task** - Type in the input field and click "+ Add Task"  
✅ **Mark complete** - Click the checkbox next to any task  
✅ **Delete a task** - Click the trash icon (🗑️)  
✅ **See statistics** - Track Total, Completed, and Pending tasks

## 📂 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main component (state & logic) |
| `src/components/TaskForm.jsx` | Input form component |
| `src/components/TaskList.jsx` | Tasks container |
| `src/components/TaskItem.jsx` | Individual task item |
| `src/App.css` | Layout & styling |

## 🎨 Customization Ideas

Change the gradient in `src/App.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Change the header emoji in `src/App.jsx`:
```jsx
<h1>📝 Daily Task Manager</h1>
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally

That's it! You're ready to manage tasks! 🎉
