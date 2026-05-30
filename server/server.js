require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');
const { User, Discussion, Message } = require('./models/Schemas');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] }
});

connectDB();

// --- REST APIs ---

// 1. Register
app.post('/api/auth/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        const user = await User.create({ username, password: hashedPassword });
        res.status(201).json({ message: "User created" });
    } catch (err) { res.status(400).json({ error: "Username exists" }); }
});

// 2. Login
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET);
    res.json({ token, username: user.username, userId: user._id });
});

// 3. Get all discussions
app.get('/api/discussions', async (req, res) => {
    const discussions = await Discussion.find().populate('creator', 'username');
    res.json(discussions);
});

// 4. Create discussion
app.post('/api/discussions', async (req, res) => {
    const { title, creatorId } = req.body;
    const discussion = await Discussion.create({ title, creator: creatorId });
    res.json(discussion);
});

// 5. Get chat history
app.get('/api/messages/:discussionId', async (req, res) => {
    const messages = await Message.find({ discussionId: req.params.discussionId })
                                  .populate('sender', 'username')
                                  .sort('timestamp');
    res.json(messages);
});

// --- SOCKET.IO ---
io.on('connection', (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on('join_room', (discussionId) => {
        socket.join(discussionId);
        console.log(`User joined room: ${discussionId}`);
    });

    socket.on('send_message', async (data) => {
        // Save to DB
        const newMessage = await Message.create({
            discussionId: data.discussionId,
            sender: data.senderId,
            text: data.text
        });
        
        const populatedMessage = await newMessage.populate('sender', 'username');
        
        // Broadcast to room
        io.to(data.discussionId).emit('receive_message', populatedMessage);
    });

    socket.on('disconnect', () => {
        console.log('User Disconnected', socket.id);
    });
});

server.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));