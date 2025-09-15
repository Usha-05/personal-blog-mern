# MERN Personal Blog

A simple blog platform built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).  
Users can add, view, edit, and delete blog posts.

---

## 🚀 Features
- Create, Read, Update, Delete (CRUD) blog posts
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React + React Router + Axios
- API tested with Postman
- Full-stack project for practice and portfolio

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Axios, React Router
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB
- **Tools:** Postman

---

## 📂 Project Structure
```
personal-blog-mern/
│── backend/        # Express + MongoDB API
│   ├── models/     # Mongoose schemas
│   ├── routes/     # API routes
│   ├── server.js   # Main server file
│   └── .env.example
│
│── frontend/       # React client
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API calls with Axios
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository (or extract ZIP)
```bash
git clone https://github.com/your-username/personal-blog-mern.git
cd personal-blog-mern
```

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set your MongoDB URI
npm run dev   # start backend with nodemon
```

Server runs on **http://localhost:5000**

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**

---

## 🔗 API Endpoints
| Method | Endpoint       | Description       |
|--------|---------------|-------------------|
| GET    | /api/posts     | Get all posts     |
| POST   | /api/posts     | Create new post   |
| PUT    | /api/posts/:id | Update a post     |
| DELETE | /api/posts/:id | Delete a post     |

---

## 🎯 Outcome
By completing this project, you will learn how to:
- Build a full-stack MERN application
- Connect frontend and backend with REST APIs
- Perform CRUD operations in MongoDB
- Use React Router for navigation

---

## 📝 License
This project is for **learning purposes** as part of MERN Internship tasks.
