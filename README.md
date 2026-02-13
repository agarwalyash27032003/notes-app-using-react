# 📝 Notes App

A clean and responsive Notes Application built using **React** and **Tailwind CSS**.  
Users can add and delete notes with a modern dark-themed UI.

---

## 🚀 Features

- ✍️ Add Notes (Title + Details)
- 🗑️ Delete Notes
- 📱 Fully Responsive (Mobile Friendly)
- 🎨 Modern Gradient Dark UI
- ⚡ Fast & Lightweight
- 💡 Built using React Hooks

---

## 🛠️ Tech Stack

- React (useState Hook)
- Tailwind CSS
- JavaScript (ES6+)
- Vite (for fast development build)

---

## 📂 Project Structure

```
notes-app/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

---

## 🧠 How It Works

- `useState` manages:
  - Title input
  - Details input
  - Notes array

- When user clicks **Add Note**:
  - A new object `{ title, details }` is added to the notes array
  - React re-renders the UI automatically

- When user clicks **Delete**:
  - The selected note is removed from state
  - UI updates instantly

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/notes-app.git
```

### 2️⃣ Navigate into project folder

```bash
cd notes-app
```

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Start development server

```bash
npm run dev
```

---

## 📱 Responsive Design

- 📱 Mobile → Single column layout
- 📲 Tablet → 2 column grid
- 💻 Desktop → 3 column grid
- Smooth hover animations
- Break-word protection for long text

---

## ✨ UI Highlights

- Gradient dark background
- Soft card shadows
- Smooth hover scale animation
- Clean typography
- Modern minimal design

---

## 📌 Future Improvements

- ✏️ Edit Notes feature
- 💾 LocalStorage persistence
- 🔍 Search functionality
- 🌙 Dark/Light mode toggle
- 📌 Pin important notes
- 🎬 Add smooth animations

---

## 👨‍💻 Author

**Yash Agarwal**

---

## 📄 License

This project is open-source and free to use.
