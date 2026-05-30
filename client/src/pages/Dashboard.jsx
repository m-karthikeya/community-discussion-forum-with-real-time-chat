import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const [discussions, setDiscussions] = useState([]);
    const [title, setTitle] = useState('');
    const navigate = useNavigate();
    
    const username = localStorage.getItem('username');
    const userId = localStorage.getItem('userId');

    // Check if user is logged in, otherwise kick them back to login
    useEffect(() => {
        if (!username || !userId) {
            navigate('/');
        } else {
            fetchDiscussions();
        }
    }, [navigate, username, userId]);

    const fetchDiscussions = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/discussions');
            setDiscussions(res.data);
        } catch (err) {
            console.error('Failed to fetch discussions:', err);
        }
    };

    const handleCreateDiscussion = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            await axios.post('http://localhost:5000/api/discussions', { 
                title, 
                creatorId: userId 
            });
            setTitle(''); // Clear input
            fetchDiscussions(); // Refresh the list
        } catch (err) {
            console.error('Failed to create discussion:', err);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 p-4">
            <div className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow">
                <h1 className="text-2xl font-bold text-gray-800">Welcome, {username}!</h1>
                <button 
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                >
                    Logout
                </button>
            </div>

            {/* Create Discussion Form */}
            <form onSubmit={handleCreateDiscussion} className="bg-white p-6 rounded shadow mb-8 flex gap-4">
                <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Start a new discussion topic..." 
                    className="flex-1 border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                    type="submit" 
                    className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition"
                >
                    Create Topic
                </button>
            </form>

            {/* Discussion List */}
            <div className="bg-white rounded shadow overflow-hidden">
                <h2 className="text-xl font-bold p-4 bg-gray-50 border-b text-gray-700">Active Discussions</h2>
                {discussions.length === 0 ? (
                    <p className="p-4 text-gray-500 text-center">No discussions yet. Be the first to start one!</p>
                ) : (
                    <ul className="divide-y divide-gray-200">
                        {discussions.map((disc) => (
                            <li key={disc._id} className="p-4 hover:bg-gray-50 transition flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg text-blue-600">{disc.title}</h3>
                                    <p className="text-sm text-gray-500">Created by {disc.creator?.username || 'Unknown'}</p>
                                </div>
                                <button 
                                    onClick={() => navigate(`/room/${disc._id}`, { state: { title: disc.title } })}
                                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                                >
                                    Join Chat
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}