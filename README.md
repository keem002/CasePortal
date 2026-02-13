#  CasePortal

CasePortal is a backend application built using **Node.js** and **Express.js**.  
It is designed to manage and handle case-related operations efficiently through RESTful APIs.

This project demonstrates backend development concepts including server setup, routing, middleware handling, and structured API responses.

---

##  Features

- Create and manage cases
- RESTful API structure
- Organized backend architecture
- Secure configuration using environment variables
- JSON-based request and response handling
- Scalable project structure

---

## Tech Stack

- Node.js
- Express.js
- JavaScript (ES6)
- npm

---

##  Project Structure

```
CasePortal/
│── node_modules/
│── server.js
│── package.json
│── package-lock.json
│── .gitignore
│── README.md
```

---

## Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/keem002/CasePortal.git
```

### 2️⃣ Navigate to the Project Folder

```
cd CasePortal
```

### 3️⃣ Install Dependencies

```
npm install
```

### 4️⃣ Start the Server

```
node server.js
```

Server will run on:

```
http://localhost:3000
```

(Port may vary depending on your configuration)

---

##  API Endpoints

Example endpoints:

```
GET     /
POST    /cases
GET     /cases/:id
PUT     /cases/:id
DELETE  /cases/:id
```

Modify according to your implemented routes.

---

##  Environment Variables

If using `.env` file, create one in the root directory:

```
PORT=3000
```

Make sure `.env` is added in `.gitignore`.

---

## 🎯 Project Purpose

CasePortal was built to practice and demonstrate backend development skills including:

- REST API design
- Server configuration
- Middleware usage
- Route handling
- Clean project structuring

---

## 👩‍💻 Author

**Keem Pohare**  
Computer Science Student  
Backend Developer | Web Developer  

---

## 📜 License

This project is open-source and created for educational and development purposes.
