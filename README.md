# 💳 Razorpay Payment Integration (React + Node.js)

A full‑stack demo project integrating **Razorpay payment gateway** with a **React frontend** and **Node.js/Express backend**.  
This repository showcases secure order creation, payment verification, and a styled product catalog.

---

## 🚀 Features
- Product listing page with responsive card layout
- Razorpay checkout popup integration
- Secure backend order creation using Razorpay SDK
- Payment verification with signature validation
- Success page showing transaction reference ID
- Clean project structure with `.gitignore` to protect sensitive files

---

## 🛠 Tech Stack
- **Frontend**: React, Vite, Axios, CSS
- **Backend**: Node.js, Express, Razorpay SDK
- **Payment Gateway**: Razorpay

---

## 📂 Project Structure
```
razorpay-payment-integration/
├── frontend/        # React app
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/         # Express server
│   ├── config/
│   │   └── config.env   # ignored by Git
│   ├── controllers/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/razorpay-payment-integration.git
cd razorpay-payment-integration
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/config/`:
```env
RAZORPAY_API_KEY=your_key_here
RAZORPAY_API_SECRET=your_secret_here
PORT=8000
```

Run the backend:
```bash
npm start
```
Backend runs on `http://localhost:8000`.

---

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## 🔑 Environment Variables
- `RAZORPAY_API_KEY` → Your Razorpay Key ID  
- `RAZORPAY_API_SECRET` → Your Razorpay Secret Key  
- `PORT` → Backend server port (default: 8000)

---

## 🎨 Screenshots
(Add screenshots of your product page and success page here)

---

## 📜 License
This project is licensed under the MIT License.

---

## 🙌 Acknowledgements
- [Razorpay Docs](https://razorpay.com/docs/)  
- [React](https://react.dev/)  
- [Express](https://expressjs.com/)  
```

