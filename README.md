# 🚀 NovaMeet - Video Conferencing Platform

NovaMeet is a modern, secure, and user-friendly video conferencing platform that enables users to create and join high-quality video meetings directly from their browser. It is designed to provide a seamless online communication experience with an intuitive interface and real-time collaboration features.

---

## 📸 Home Page

![NovaMeet Home Page](frontend/public/homepage.png)

> Replace `assets/homepage.png` with your actual homepage screenshot.

---

## ✨ Features

* 🎥 High-quality video conferencing
* 🎙️ Crystal-clear audio communication
* 🔗 Create and join meeting rooms instantly
* 👥 Multiple participant support
* 💬 Real-time chat during meetings
* 📱 Responsive design for desktop and mobile devices
* 🔒 Secure authentication and protected meeting rooms
* ⚡ Fast and lightweight interface

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* HTML5
* CSS3
* JavaScript
* Axios

### Backend

* FastAPI
* Python

### Database

* MongoDB

### Authentication

* JWT (JSON Web Tokens)

### Video Communication

* WebRTC

---

## 📂 Project Structure

```text
NovaMeet/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── routes/
│   ├── models/
│   ├── requirements.txt
│   └── main.py
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/NovaMeet.git
cd NovaMeet
```

---

### 2. Backend Setup

```bash
cd backend

python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux / macOS
source .venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload
```

---

### 3. Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside the backend directory and configure the required variables.

Example:

```env
MONGODB_URI=your_database_url
JWT_SECRET_KEY=your_secret_key
```

---

## 🚀 Future Improvements

* Screen sharing
* Meeting recording
* Virtual backgrounds
* File sharing
* Live captions
* Meeting scheduling
* Waiting room
* Host controls
* Dark mode

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by **Your Name**

If you found this project useful, consider giving it a ⭐ on GitHub!
