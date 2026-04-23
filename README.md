# 🛡️ Cyber Crime Portal — Minor Project

> **Full-Stack Web Application** | Node.js + Express + MongoDB + Bootstrap 5  
> Government of India — National Cybercrime Reporting Portal (College Project Demo)

---

## 📋 Project Overview

A complete **Cyber Crime Reporting Portal** that allows citizens to:
- Register and login securely
- File cybercrime complaints online
- Track complaint status in real-time
- Admin panel to manage, update, and delete complaints

---

## 📁 Folder Structure

```
cybercrime-portal/
│
├── server.js                  ← Main Express server (entry point)
├── package.json               ← Dependencies & scripts
├── .env                       ← Environment variables
│
├── models/
│   ├── User.js                ← MongoDB User schema
│   └── Complaint.js           ← MongoDB Complaint schema
│
├── routes/
│   ├── auth.js                ← Register, Login, Get Me APIs
│   └── complaints.js          ← CRUD APIs for complaints
│
├── middleware/
│   └── auth.js                ← JWT authentication middleware
│
└── public/                    ← Frontend files (served statically)
    ├── index.html             ← 🏠 Home Page
    ├── login.html             ← 🔐 Login Page
    ├── register.html          ← 📝 Registration Page
    ├── complaint.html         ← 📋 Complaint Form Page
    ├── dashboard.html         ← 📊 Dashboard / Admin Panel
    │
    ├── css/
    │   └── style.css          ← Custom dark-theme stylesheet
    │
    └── js/
        └── main.js            ← Shared JS (auth, API, validation, toast)
```

---

## 🗄️ Database Schema

### 1. Users Collection (`users`)

| Field     | Type   | Required | Notes                         |
|-----------|--------|----------|-------------------------------|
| fullName  | String | ✅       | Min 3 characters              |
| email     | String | ✅       | Unique, validated format      |
| phone     | String | ✅       | 10-digit Indian mobile        |
| password  | String | ✅       | Bcrypt-hashed, min 8 chars    |
| role      | String | ✅       | `user` or `admin`             |
| state     | String | ✅       | Indian state                  |
| createdAt | Date   | Auto     | Timestamp                     |

### 2. Complaints Collection (`complaints`)

| Field             | Type     | Required | Notes                            |
|-------------------|----------|----------|----------------------------------|
| complaintId       | String   | Auto     | Format: CYB2024XXXXX            |
| userId            | ObjectId | ✅       | Reference to User                |
| complainantName   | String   | ✅       |                                  |
| email             | String   | ✅       |                                  |
| phone             | String   | ✅       |                                  |
| crimeType         | String   | ✅       | Enum (Online Fraud, Hacking...) |
| incidentDate      | Date     | ✅       |                                  |
| incidentLocation  | String   | ✅       |                                  |
| suspectInfo       | String   | No       | Default: Unknown                 |
| description       | String   | ✅       | Min 20 characters                |
| evidenceInfo      | String   | No       | Default: None                    |
| status            | String   | Auto     | Pending → Resolved               |
| priority          | String   | Auto     | Low / Medium / High / Critical   |
| adminRemarks      | String   | No       |                                  |
| createdAt         | Date     | Auto     |                                  |
| updatedAt         | Date     | Auto     |                                  |

---

## 🔌 REST API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint           | Description            | Auth     |
|--------|--------------------|------------------------|----------|
| POST   | /api/auth/register | Register new citizen   | Public   |
| POST   | /api/auth/login    | Login user             | Public   |
| GET    | /api/auth/me       | Get current user       | 🔒 Token |

### Complaint Routes (`/api/complaints`)

| Method | Endpoint                  | Description                     | Auth         |
|--------|---------------------------|---------------------------------|--------------|
| POST   | /api/complaints           | Submit a new complaint          | 🔒 Token     |
| GET    | /api/complaints           | Get complaints (own or all)     | 🔒 Token     |
| GET    | /api/complaints/stats     | Dashboard statistics            | 🔒 Admin     |
| GET    | /api/complaints/:id       | Get single complaint            | 🔒 Token     |
| PUT    | /api/complaints/:id       | Update complaint status/remarks | 🔒 Admin     |
| DELETE | /api/complaints/:id       | Delete complaint                | 🔒 Admin     |

### Query Parameters (GET /api/complaints)
- `?search=CYB2024` — Search by ID, name, or crime type
- `?status=Pending` — Filter by status
- `?crimeType=Hacking` — Filter by crime type

---

## ⚙️ Step-by-Step Setup & Run Instructions

### Prerequisites

Make sure you have these installed:
- ✅ [Node.js](https://nodejs.org/) (v16 or higher)
- ✅ [MongoDB Community Server](https://www.mongodb.com/try/download/community) (v6 or higher)
- ✅ npm (comes with Node.js)

Check versions:
```bash
node --version   # should show v16+
npm --version    # should show 8+
mongod --version # should show v6+
```

---

### Step 1 — Download / Extract the Project

Extract the project ZIP or clone it. You should have a folder named `cybercrime-portal`.

```bash
cd cybercrime-portal
```

---

### Step 2 — Install Dependencies

```bash
npm install
```

This will install: Express, Mongoose, bcryptjs, jsonwebtoken, dotenv, cors, nodemon.

---

### Step 3 — Start MongoDB

**Windows:**
```bash
# Option A: If MongoDB is installed as a service, it's already running
# Option B: Start manually
mongod --dbpath "C:\data\db"
```

**macOS:**
```bash
brew services start mongodb-community
# OR
mongod --config /usr/local/etc/mongod.conf
```

**Linux:**
```bash
sudo systemctl start mongod
```

Verify MongoDB is running — open another terminal:
```bash
mongosh
# You should see MongoDB shell prompt
```

---

### Step 4 — Configure Environment

The `.env` file is already included with defaults:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/cybercrime_portal
JWT_SECRET=cybercrime_super_secret_key_2024
NODE_ENV=development
```

> ⚠️ No changes needed for local development.

---

### Step 5 — Start the Server

**Option A — Normal start:**
```bash
npm start
```

**Option B — Development mode (auto-restart on file change):**
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
✅ Default admin created → Email: admin@cybercrime.gov.in | Password: Admin@1234
🚀 Server running on http://localhost:3000
```

---

### Step 6 — Open in Browser

| Page           | URL                           |
|----------------|-------------------------------|
| Home           | http://localhost:3000         |
| Login          | http://localhost:3000/login   |
| Register       | http://localhost:3000/register|
| File Complaint | http://localhost:3000/complaint|
| Dashboard      | http://localhost:3000/dashboard|

---

## 🔑 Default Admin Account

```
Email:    admin@cybercrime.gov.in
Password: Admin@1234
```

> This account is **auto-created** on first server start. Use it to access the Admin Dashboard.

---

## 📸 Pages Overview

| Page | Features |
|------|----------|
| **Home** | Hero section, How It Works, Crime Types, Helpline banner |
| **Login** | Email + Password validation, JWT auth, real-time error messages |
| **Register** | Full validation: name, email, phone, state, password strength meter |
| **Complaint Form** | 3-section form, character counter, dropdown, textarea, date picker, declaration |
| **Dashboard** | Stat cards, crime type bar chart, complaint table, search/filter, view/edit/delete |

---

## ✅ College Requirements Checklist

| Requirement | Status |
|-------------|--------|
| 5+ functional web pages | ✅ Home, Login, Register, Complaint Form, Dashboard |
| Input types: text, email, password, dropdown, textarea | ✅ All included |
| Client-side validation (required, email, password rules) | ✅ Fully implemented |
| Proper error messages | ✅ Real-time inline feedback + toast notifications |
| Submit + Reset buttons | ✅ All forms |
| Backend: Node.js + Express | ✅ server.js |
| APIs: Register, Login, Complaint Submit | ✅ /api/auth + /api/complaints |
| Database: MongoDB | ✅ mongoose + Atlas/local |
| Insert / Retrieve / Update / Delete data | ✅ Full CRUD |
| Complaints in table format | ✅ Dashboard table |
| Dashboard page | ✅ With stats, chart, table |
| Search / Filter | ✅ By status, type, keyword |
| Responsive design (Bootstrap) | ✅ Bootstrap 5 |
| Navigation menu | ✅ Dynamic navbar |
| Clean layout | ✅ Dark theme, consistent design |

---

## 🐞 Troubleshooting

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <pid> /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

**MongoDB connection failed:**
- Make sure MongoDB service is running
- Check if port 27017 is blocked by firewall
- Try connecting with: `mongosh mongodb://localhost:27017`

**Dependencies not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🧑‍💻 Technology Stack

| Layer      | Technology             |
|------------|------------------------|
| Frontend   | HTML5, CSS3, Bootstrap 5, Vanilla JS |
| Backend    | Node.js v18, Express.js v4 |
| Database   | MongoDB + Mongoose ODM |
| Auth       | JWT (jsonwebtoken) + bcryptjs |
| UI Icons   | Bootstrap Icons v1.11 |
| Fonts      | Rajdhani + Noto Sans (Google Fonts) |

---

*Minor Project — Computer Science / Information Technology*  
*Cyber Crime Portal — Government of India Demo*
