import React, { useState } from 'react';
import './index.css';

const App = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [profileImage, setProfileImage] = useState('https://media.istockphoto.com/id/2201070173/vector/user-profile-icon-profile-picture-portrait-symbol-user-member-people-icon-in-flat-style.jpg?s=2048x2048&w=is&k=20&c=788Qe6KcMLXMf0y-N17QcTy5MEMzkaGxLuqzzcU_194=');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setMessage('');
    setProfileImage('https://media.istockphoto.com/id/2201070173/vector/user-profile-icon-profile-picture-portrait-symbol-user-member-people-icon-in-flat-style.jpg?s=2048x2048&w=is&k=20&c=788Qe6KcMLXMf0y-N17QcTy5MEMzkaGxLuqzzcU_194=');
    setSubmitted(false);
  };

  return (
    <div className="flex items-center justify-center  min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white px-4">
      {!submitted ? (
        <form
          className="border-2 border-white w-full max-w-md bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-xl p-8 space-y-5"
          onSubmit={handleSubmit}
          onReset={handleReset}
        >
          <h1 className=" text-3xl font-bold text-center text-white mb-4">📝 Create Your Profile</h1>

          <div className="flex items-center justify-center gap-4">
            <input
              type="file"
              accept="image/*"
              className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-500 file:text-white hover:file:bg-pink-600"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setProfileImage(reader.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <img
              src={profileImage}
              alt="Preview"
              className="rounded-full w-16 h-16 border-2 border-white object-cover"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Username:</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              placeholder="Enter Your Name"
              className="w-full px-4 py-2 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Email:</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-4 py-2 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Password:</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter Your Password"
              className="w-full px-4 py-2 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Description:</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message"
              className="w-full px-4 py-2 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              rows={3}
              required
            />
          </div>

          <div className="flex justify-between gap-4 pt-4">
            <button
              type="submit"
              className="w-1/2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-2 rounded-lg font-bold"
            >
              Submit
            </button>

            <button
              type="reset"
              className="w-1/2 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white py-2 rounded-lg font-bold"
            >
              Reset
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white border-2 border-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl p-10  ">
          <img
            src={profileImage}
            alt="Profile"
            className="bg-white rounded-full w-32 h-32 mx-auto mb-4 border-2 border-white object-cover"
          />
          <h2 className="bg-white bg-opacity-10 backdrop-blur-lg shadow-2xl p-5 w-full max-w-md ">👧 USERNAME : {username}</h2>
          <p className="bg-white bg-opacity-10 backdrop-blur-lg  shadow-2xl p-5 w-full max-w-md ">📧 EMAIL: {email}</p>
          <p className="bg-white bg-opacity-10 backdrop-blur-lg  shadow-2xl p-5 w-full max-w-md ">📝 DESCRIPTION {message}</p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-500 hover:to-purple-600 text-white py-2 px-6 rounded-lg font-semibold text-center mt-6 block mx-auto"
          >
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
