# Real-Time Community Discussion Forum

A Full-Stack web application that combines the threaded, topic-based discussions of a traditional forum with the instant messaging capabilities of a live chat application. 

This project was built to demonstrate proficiency in both standard RESTful architecture for stateless CRUD operations and Event-Driven architecture for stateful, bi-directional WebSockets.

## Features

- User Authentication: Secure registration and login flow utilizing JSON Web Tokens (JWT) and bcrypt password hashing.
- Topic-Based Threads: Users can create and browse persistent discussion topics on a centralized dashboard.
- Live Chat Rooms: Joining a topic dynamically connects the user to an isolated Socket.IO room, preventing message bleeding across different topics.
- Real-Time Duplex Communication: Messages are broadcasted instantly to all connected clients without HTTP polling.
- Persistent Chat History: Live Socket messages are simultaneously saved to a MongoDB database, ensuring chat history is preserved upon page refresh or reconnection.

## Tech Stack

Frontend:
- React.js (Vite)
- Tailwind CSS
- React Router DOM
- Socket.IO Client
- Axios

Backend:
- Node.js
- Express.js
- Socket.IO
- MongoDB (Mongoose)
- JWT & Bcryptjs

## Visual Showcase

![Login Page](./images/login_page.png)
*Login and Registration Interface*

![Dashboard and Home Page](./images/home_page.png)
*Centralized dashboard to view and create new discussion topics*

![Live Chat Room](./images/sample_discussion.png)
*Real-time bi-directional chat room isolated by topic*

## Folder Structure

```text
Community-Discussion-Forum/
|-- client/
|   |-- public/
|   |   |-- favicon.svg
|   |   |-- icons.svg
|   |-- src/
|   |   |-- pages/
|   |   |   |-- Dashboard.jsx
|   |   |   |-- Login.jsx
|   |   |   |-- Room.jsx
|   |   |-- App.jsx
|   |   |-- index.css
|   |   |-- main.jsx
|   |-- index.html
|   |-- package.json
|   |-- tailwind.config.js
|   |-- vite.config.js
|-- images/
|   |-- home_page.png
|   |-- login_page.png
|   |-- sample_discussion.png
|-- server/
|   |-- config/
|   |   |-- db.js
|   |-- models/
|   |   |-- Schemas.js
|   |-- .env.example
|   |-- package.json
|   |-- server.js
|-- .gitignore
|-- README.md

```

## Architecture and System Flow

1. REST API Flow: Client -> POST /api/discussions (JWT Header) -> Express / Express Middleware -> Mongoose Save -> 201 Created
2. WebSocket Flow: Client clicks topic -> Emits join_room(ID) -> Socket server segregates connection -> Client sends message -> Server persists to DB -> Server broadcasts to room(ID)

## Local Installation and Setup

### 1. Clone the repository

```bash
git clone [https://github.com/yourusername/mern-realtime-discussion-forum.git](https://github.com/yourusername/mern-realtime-discussion-forum.git)
cd mern-realtime-discussion-forum

```

### 2. Setup the Backend

```bash
cd server
npm install

```

Create a `.env` file in the `server` directory and configure your variables (refer to `.env.example`):

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key

```

Start the backend server:

```bash
npm run dev

```

### 3. Setup the Frontend

Open a new terminal window:

```bash
cd client
npm install
npm run dev

```

The application will be running at `http://localhost:5173`.


