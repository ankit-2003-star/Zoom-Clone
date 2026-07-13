# 🎥 NovaMeet - Real-Time Video Conferencing Platform

NovaMeet is a modern real-time video conferencing web application that enables users to create and join secure meeting rooms with high-quality audio and video communication. It is built using the MERN stack along with WebRTC and Socket.IO for seamless peer-to-peer communication.

---

## 📸 Home Page

![NovaMeet Home](frontend/public/homepage.png)

---

## ✨ Features

- 🎥 High-quality video conferencing
- 🎙️ Real-time audio communication
- 👥 Create and join meeting rooms instantly
- 🔐 Secure user authentication using JWT
- ⚡ Low latency communication using WebRTC
- 📡 Real-time signaling with Socket.IO
- 📱 Responsive UI for desktop and mobile
- 🚪 Easy meeting room management

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Real-Time Communication

- WebRTC
- Socket.IO

### Authentication

- JSON Web Tokens (JWT)

---

## 📁 Project Structure

```
NovaMeet-Real-Time-Video-Conferencing-Platform
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── app.js
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/NovaMeet-Real-Time-Video-Conferencing-Platform.git

cd NovaMeet-Real-Time-Video-Conferencing-Platform
```

---

## Backend Setup

```bash
cd backend

npm install

npm run dev
```

If your project doesn't use nodemon:

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Create a `.env` file inside the **backend** directory.

Example:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| React | Frontend UI |
| Vite | Frontend Build Tool |
| Express.js | Backend Framework |
| Node.js | Runtime Environment |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| Socket.IO | Real-time Signaling |
| WebRTC | Peer-to-Peer Video Calls |
| JWT | Authentication |

---

## Future Enhancements

- 📺 Screen Sharing
- 🎥 Meeting Recording
- 💬 In-meeting Chat
- 📂 File Sharing
- 🎙️ Noise Suppression
- 🌙 Dark Mode
- 📅 Meeting Scheduling
- 👨‍💼 Host Controls
- 👥 Waiting Room
- 📱 Progressive Web App (PWA)

---

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create your feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push the branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## Author

**Ankit Anand**

GitHub: https://github.com/ankit-2003-star

⭐ If you like this project, don't forget to star the repository!
