# intren-dasboard
![alt text](Screenshot_2025-08-05_22_13_44.png) ![alt text](Screenshot_2025-08-05_22_14_43.png)


Referral Dashboard App
This is a full-stack web application that allows users to log in and view their referral dashboard, including their referral code, total donations raised, and unlockable rewards.

Features
Simple login screen (frontend-only for demo)

Referral dashboard showing:

User name

Referral code

Total donations

Unlockable rewards (e.g. T-Shirt, Certificate, Internship)

Backend API that serves mock user data

Tech Stack
Frontend:

React

React Router

Axios

Backend:

Node.js

Express.js


Folder Structure
vite-project/
├── backend/
│   └── index.js
├── src/
│   ├── component/
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── package.json
├── vite.config.js

Getting Started
Prerequisites
Node.js installed



Installation

1. Clone the repository
git clone https://github.com/your-username/referral-dashboard.git
cd referral-dashboard
2. Install frontend dependencies

npm install

3. Install backend dependencies
cd backend
npm init -y
npm install express cors

Running the App
1. Start the backend server

node backend/server.js

This will start the Express server on http://localhost:5000.


2. Start the frontend (Vite) server
Open a new terminal tab or window:
cd vite-project
npm run dev

API Endpoint
GET /user

Returns sample user data:
{
  "name": "Abhishek",
  "referralCode": "ABHI123",
  "totalDonations": 4200
}

License

This project is licensed for learning and demonstration purposes.