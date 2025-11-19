# Hero-IO – Action Adventure Multiplayer Game ⚔️

**Hero-IO** is a browser-based real-time multiplayer action game where players control heroes, move around the map, collect items, and battle other players. Built using modern JavaScript technologies, it delivers a fast, lightweight, and engaging gameplay experience.

---

## 🚀 Live Demo

*(Add your live link here if you deploy the project.)*

---

## ✨ Features

- ⚡ Real-time multiplayer gameplay  
- 🎮 Smooth hero movement controls  
- 🗡️ Player vs Player combat  
- ⭐ Collect items & gain power-ups  
- 📈 Level-up system  
- 🖼️ Canvas-based rendering  
- 📱 Responsive for both mobile and desktop  
- 🔌 WebSocket server for live sync  

---

## 🛠️ Tech Stack

### **Frontend**
- HTML5 Canvas  
- JavaScript  
- CSS / Tailwind  

### **Backend**
- Node.js  
- Express.js  
- WebSocket (`ws` or socket.io`)  

---

## 📦 Installation & Setup (Full Guide)

Follow these steps to run **Hero-IO** locally.

---

### **1. Clone the Repository**

```bash
git clone https://github.com/whahidul12/assingment-008_Hero-IO.git
cd assingment-008_Hero-IO
```

---

### **2. Install Dependencies**

```bash
npm install
```

This installs server-side packages & WebSocket libraries.

---

### **3. Environment Variables (If Required)**

If your server needs a custom port or WebSocket config, create `.env` in the root:

```
PORT=5000
WS_PORT=5001
```

If you don't use env configs — remove this section.

---

### **4. Start the Game Server**

To run the game:

```bash
npm start
```

Or, if you have a development script:

```bash
npm run dev
```

---

### **5. Open the Game**

Once the server is running, open:

```
http://localhost:5000
```

Your game should load immediately.

---

## 📁 Project Structure

```
Hero-IO/
│
├── client/
│   ├── index.html        # Main game page
│   ├── style.css         # Game styles
│   ├── main.js           # Client-side game logic
│   ├── assets/           # Images, sprites, icons
│
├── server/
│   ├── index.js          # Express + WebSocket server
│   ├── game.js           # Game logic and multiplayer syncing
│   └── utils/            # Helpers and utilities
│
├── package.json
└── README.md
```

---

## 📚 What I Learned

- Implementing real-time multiplayer logic  
- WebSocket communication between client & server  
- Handling player state, movement, physics, collisions  
- Optimizing canvas rendering  
- Structuring game architecture in JavaScript  
- Managing multiple players simultaneously  

---

## 🤝 Contributing

Want to improve the game?

1. Fork the repo  
2. Create a new branch (`git checkout -b feature-name`)  
3. Commit your changes  
4. Push the branch  
5. Open a Pull Request  

---

## 👤 Author

**Whahidul Islam**  
📧 Email: `whahid.cnits@email.com`  
🌐 GitHub: https://github.com/whahidul12  

---

## 📄 License

This project is licensed under the **MIT License**.

---

⚔️ **Thanks for playing Hero-IO!**  
Feel free to upgrade, customize, and expand the game.
