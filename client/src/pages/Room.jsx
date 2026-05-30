import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import io from 'socket.io-client';
import axios from 'axios';

const socket = io.connect('http://localhost:5000');

export default function Room() {
    const { id } = useParams();
    const location = useLocation();
    const [messages, setMessages] = useState([]);
    const [currentMessage, setCurrentMessage] = useState('');
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');

    useEffect(() => {
        // Fetch history
        axios.get(`http://localhost:5000/api/messages/${id}`).then(res => setMessages(res.data));

        // Join Socket Room
        socket.emit('join_room', id);

        // Listen for new messages
        socket.on('receive_message', (data) => {
            setMessages((list) => [...list, data]);
        });

        return () => socket.off('receive_message'); // Cleanup
    }, [id]);

    const sendMessage = async () => {
        if (currentMessage !== "") {
            const messageData = {
                discussionId: id,
                senderId: userId,
                text: currentMessage
            };
            socket.emit('send_message', messageData);
            setCurrentMessage('');
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-lg overflow-hidden flex flex-col h-[80vh]">
            <div className="bg-blue-600 text-white p-4 font-bold text-lg">
                Discussion Room: {location.state?.title || id}
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`mb-4 flex ${msg.sender._id === userId || msg.sender === userId ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-lg p-3 shadow-sm ${msg.sender._id === userId || msg.sender === userId ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'}`}>
                            <p className="text-xs font-bold mb-1 opacity-75">{msg.sender.username}</p>
                            <p>{msg.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 bg-white border-t flex gap-2">
                <input 
                    type="text" 
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1 border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Type a message..."
                />
                <button onClick={sendMessage} className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition">
                    Send
                </button>
            </div>
        </div>
    );
}