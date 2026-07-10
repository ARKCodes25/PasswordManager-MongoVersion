# 🔐 Password Manager

A secure and user-friendly **Password Manager** built using **React**, **Tailwind CSS**, **Express.js**, and **MongoDB**. The application allows users to securely store, manage, and organize their website credentials through a clean and intuitive interface.

> **Note:** This project is **not fully responsive** and may not display optimally on some devices.


## ✨ Features

- 🔐 Store website credentials securely
- ➕ Add new passwords
- ✏️ Edit saved credentials
- 🗑️ Delete passwords
- 👁️ Show/Hide password functionality
- 📋 Copy usernames and passwords to the clipboard
- 💾 Store credentials in MongoDB
- ⚡ REST API powered by Express.js
- ⚛️ Fast frontend built with React
- 🎨 Clean and modern UI using Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend
- React
- Tailwind CSS
- JavaScript (ES6+)
- Vite

### Backend
- Node.js
- Express.js

### Database
- MongoDB

---

## 📂 Project Structure

```text
password-manager/
├── backend/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── public/
│   ├── icons/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── output.css
│
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB

### Installation

1. Clone the repository.

```bash
git clone https://github.com/your-username/password-manager.git
```

2. Navigate to the project directory.

```bash
cd password-manager
```

3. Install frontend dependencies.

```bash
npm install
```

4. Install backend dependencies.

```bash
cd backend
npm install
```

5. Create a `.env` file inside the `backend` directory and configure your MongoDB connection.

```env
MONGO_URI=your_mongodb_connection_string
```

6. Start the backend server.

```bash
cd backend
node server.js
```

7. Start the frontend development server.

```bash
npm run dev
```

8. Open the local development URL displayed in your terminal.

---

## 🎯 Learning Outcomes

This project helped me strengthen my understanding of:

- Full-stack web development
- Building REST APIs with Express.js
- MongoDB database integration
- CRUD operations
- React component-based architecture
- State management in React
- Client-server communication
- Tailwind CSS styling
- Project organization using Vite

---

## 📌 Limitations

- ❌ Not fully responsive on some devices
- ❌ No user authentication or login system
- ❌ Passwords are not end-to-end encrypted
- ❌ Data is stored in a single MongoDB database without multi-user support

---

## 🤝 Acknowledgements

This project was developed as part of my learning journey. I referred to YouTube tutorials, official documentation, AI-assisted tools, and my own understanding while building the application and exploring full-stack web development concepts.

---

## 📄 License

This project is intended for educational and learning purposes.
