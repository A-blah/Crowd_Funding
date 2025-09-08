'use client';
import { useState } from 'react';

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData;
    
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setMessage(data.message);
        setUser(data.user);
        setFormData({ email: '', password: '', name: '' });
      } else {
        setMessage(data.error);
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  if (user) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user.name}!</h1>
        <p className="text-gray-600 mb-4">Email: {user.email}</p>
        
        <div className="space-y-3">
          <button className="w-full p-3 bg-green-500 text-white rounded hover:bg-green-600">
            Connect MetaMask
          </button>
          <button className="w-full p-3 bg-purple-500 text-white rounded hover:bg-purple-600">
            Create Campaign
          </button>
          <button className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600">
            View All Campaigns
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Crowdfunding dApp</h1>
      
      <div className="mb-6">
        <button
          onClick={() => setIsLogin(true)}
          className={`px-4 py-2 mr-2 rounded ${isLogin ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Login
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className={`px-4 py-2 rounded ${!isLogin ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Sign Up
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-3 border rounded"
            required
          />
        )}
        
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full p-3 border rounded"
          required
        />
        
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          className="w-full p-3 border rounded"
          required
        />
        
        <button 
          type="submit"
          className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>
      
      {message && (
        <p className="mt-4 p-3 bg-gray-100 rounded">{message}</p>
      )}
    </div>
  );
}