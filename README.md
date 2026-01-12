# 🛒 Full Stack E-Commerce Application

A complete **E-Commerce Web Application** built with **React (Frontend)** and **Laravel (Backend)**.  
Designed to simulate a real-world e-commerce platform with a **Demo Mode** for portfolio exploration.

---

## 🔗 Project Repositories

- **Frontend (React)**  
  [https://github.com/Majed179081-art/E-commerce](https://github.com/Majed179081-art/E-commerce)

- **Backend (Laravel API)**  
  [https://github.com/Majed179081-art/E-commerce-backend](https://github.com/Majed179081-art/E-commerce-backend)

---

## 📖 Project Description

This project demonstrates a real e-commerce system with:

- Public store pages
- Authentication system
- Role-based authorization (Admin/User)
- Admin dashboard
- REST API backend
- Demo Mode for exploring UI without backend

The frontend communicates with the backend using a **RESTful API**.  
If the backend is offline (or on Netlify), **Demo Mode** loads cached data and simulates interactions safely.

---

## 🎯 Goals

- Showcase a full-stack project
- Implement real authentication & permissions
- Handle backend offline / errors gracefully
- Present a portfolio-ready project

---

## ✨ Features

### Frontend (React)
- React + Create React App
- React Router for navigation
- Context API for global state
- Axios with interceptors & GET caching
- Responsive design (desktop & mobile)
- Admin & public pages

### Authentication & Authorization
- Login & Register
- Token-based authentication
- Role-based access (Admin / User)
- Demo Admin account for testing

### Demo Mode
- GET requests use `localStorage` cache
- POST / PUT / DELETE requests show safe informational messages
- Demo admin account available for exploration
- Full dashboard and UI functionality even offline

---

## 👤 Demo Admin Account

Use to explore the dashboard:
Password: 123456
Email: demo@admin.com

> ⚠️ Demo account only. All actions are simulated.

---

## ⚙️ Tech Stack

**Frontend:**
- React
- React Router
- Context API
- Axios
- Bootstrap
- i18next (multi-language)

**Backend:**
- Laravel
- REST API
- Sanctum / token authentication
- Role & permission system

---

## 🚀 Run Frontend Locally

 Clone repo:  

```bash
git clone https://github.com/Majed179081-art/E-commerce.git
cd E-commerce

 Install dependencies:
npm install

Run development server:
npm start

2. Open http://localhost:3000 in browser.


 Build Production Version:
npm run build
```
Output will be in build/ folder. Deploy on Netlify / Vercel.

🌍 Deployment Notes

Frontend hosted separately from backend

Demo Mode ensures full UI works offline

Ideal for portfolio presentation



📌 Why Portfolio-Ready

Full-stack project

Realistic authentication & roles

Handles offline / errors gracefully

Clean architecture and reusable components

Shows UI, logic, and API integration skills


👨‍💻 Author

Majed – React Frontend Developer | API Integration Specialist (Enhancing Existing Backend)
GitHub: https://github.com/Majed179081-art
---

## 👨‍💻 My Contributions

This project is based on an existing Laravel backend. My role included:

- **Frontend:** Developed the React app using React Router, Context API, and Axios.
- **Backend Integration:** Extended the existing API with new features such as:
  - Orders management
  - Settings page
  - Notifications system
- Added **models, migrations, controllers, and endpoints** to support the new features.
- Implemented **token-based authentication** and **role-based access** for the new endpoints.
- Handled **offline / demo mode** for safe interaction without breaking UI.
- Used AI assistance to speed up development and ensure code quality.
- Maintained full compatibility with existing backend functionality.

> ⚠️ Note: Backend was not built from scratch. I enhanced and extended an existing API to add features and improve the platform.
