import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isLoginMode) {
            // --- LOGIN FLOW ---
            try {
                const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('username', res.data.username);
                localStorage.setItem('userId', res.data.userId);
                navigate('/dashboard');
            } catch (err) {
                alert('Login failed. Please check your credentials.');
            }
        } else {
            // --- REGISTER FLOW ---
            try {
                await axios.post('http://localhost:5000/api/auth/register', { username, password });
                alert('Registration successful! You can now log in.');
                setIsLoginMode(true); // Switch back to login mode automatically
                setPassword(''); // Clear the password field for safety
            } catch (err) {
                alert('Registration failed. That username might already exist.');
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    {isLoginMode ? 'Forum Login' : 'Create an Account'}
                </h2>
                
                <input 
                    className="w-full border p-3 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Username" 
                    value={username}
                    onChange={e => setUsername(e.target.value)} 
                    required
                />
                <input 
                    className="w-full border p-3 mb-6 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)} 
                    required
                />
                
                <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700 transition mb-4">
                    {isLoginMode ? 'Login' : 'Register'}
                </button>

                {/* Toggle Button */}
                <p className="text-center text-sm text-gray-600">
                    {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                    <button 
                        type="button" 
                        onClick={() => setIsLoginMode(!isLoginMode)}
                        className="text-blue-600 font-bold hover:underline"
                    >
                        {isLoginMode ? 'Register here' : 'Login here'}
                    </button>
                </p>
            </form>
        </div>
    );
}