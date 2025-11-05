
# ✅ Task Manager Frontend (React + Vite)

This is a simple frontend built using **React + Vite** to test the AWS-deployed Task Manager backend.

You can use this UI to:
✔ Get all tasks  
✔ Add a new task  
✔ Delete a task  

No need to run backend locally — it connects directly to your AWS server.

---

## ✅ Live Backend API Used
```
http://16.16.206.12:3000
```

### ✅ Required Token (Automatically included inside App.jsx)
All API requests include this JWT token:
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoicHJha2FzaC1kZW1vIiwicm9sZSI6InRlc3RlciIsImlhdCI6MTc2MjM2ODAwNCwiZXhwIjoxNzY0OTYwMDA0fQ.rvm3NLts-OyGdJhCYZ1Bi0jbAXD0x1wQrAP2BSl_cSg
```

---

## ✅ How to Run

### 1️⃣ Clone this project
```bash
git clone https://github.com/PRM710/frontend_sample_for_todo.git
cd frontend_sample_for_todo
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Start app
```bash
npm run dev
```

✅ Now open the URL shown in terminal (usually http://localhost:5173)

---

## ✅ Features
✔ Fetch tasks from AWS  
✔ Add a new task  
✔ Delete tasks  
✔ Auto refresh after actions  
✔ Clean UI

---

## ✅ Tech Stack
- React + Vite
- Axios
- CSS Flexbox

---

## ✅ Project Structure
```
frontend_sample_for_todo/
 ├─ src/
 │   ├─ App.jsx
 │   ├─ App.css
 │   ├─ main.jsx
 ├─ index.html
 ├─ package.json
 ├─ vite.config.js
```

---

## ✅ API Endpoints Used
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /tasks | Get all tasks |
| POST | /tasks | Add task |
| GET | /tasks/:id | Get task by ID |
| DELETE | /tasks/:id | Remove task |

---

✅ The frontend is ready.  
✅ No backend setup needed locally.  
✅ Connects directly to AWS and uses JWT automatically.
