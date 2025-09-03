import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});

//   useEffect(() => {
//     // Fetch user data from API or local storage
//     const userData = JSON.parse(localStorage.getItem('user'));
//     setUser(userData);
//   }, []);

  const handleLogout = () => {
    // Remove user data from local storage
    localStorage.removeItem('user');
    navigate('/users/login');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold mb-4">Profile Page</h1>
      <p className="text-lg mb-4">Welcome, {user.name}!</p>
      <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Profile;