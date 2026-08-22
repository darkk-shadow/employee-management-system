# Employee Management System

A simple and responsive **Employee Management System** built using **React.js, Vite, Axios, and JSON Server**.

This project allows users to manage employee records with basic CRUD operations and search functionality.

## 🚀 Features

* Add new employees
* View all employees
* Edit employee details
* Delete employees
* Search employees by name
* Responsive employee table
* REST API integration using Axios
* Data storage using JSON Server

## 🛠️ Technologies Used

* React.js
* Vite
* JavaScript
* HTML5
* CSS3
* Axios
* React Router DOM
* JSON Server

## 📂 Project Structure

```text
employee-management-system/
│
├── src/
│   ├── components/
│   │   ├── AddEmp.jsx
│   │   ├── EditEmp.jsx
│   │   └── EmpList.jsx
│   │
│   ├── service/
│   │   └── empService.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── CSS files
│
├── db.json
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/employee-management-system.git
```

Go to the project folder:

```bash
cd employee-management-system
```

Install dependencies:

```bash
npm install
```

## ▶️ Run the Project

### Start JSON Server

```bash
json-server --watch db.json --port 3000
```

### Start React

Open another terminal and run:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🔄 CRUD Operations

| Operation | Method | Description              |
| --------- | ------ | ------------------------ |
| Create    | POST   | Add a new employee       |
| Read      | GET    | Display employees        |
| Update    | PUT    | Edit employee details    |
| Delete    | DELETE | Remove an employee       |
| Search    | Filter | Search employees by name |

## 📸 Application

The application provides an employee dashboard where users can:

1. View employee details
2. Search employees
3. Add employees
4. Edit employee information
5. Delete employee records

## 🎯 Purpose

This project was created to practice **React fundamentals, component-based development, API integration, CRUD operations, React Router, state management, and frontend development**.

## 👨‍💻 Author

**Balaji**

Java Full Stack Developer | React | Java | Spring Boot | SQL
