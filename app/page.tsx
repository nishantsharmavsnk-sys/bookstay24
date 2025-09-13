import React from 'react';

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-200 via-white to-blue-400">
      <div className="bg-white bg-opacity-95 rounded-3xl shadow-2xl p-10 md:p-16 flex flex-col items-center">
        <img
          src="/logo.png"
          alt="BookStay24 Logo"
          className="w-24 h-24 mb-6 rounded-full shadow-lg"
        />
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 text-center">
          BookStay24
        </h1>
        <p className="text-lg md:text-xl text-gray-800 mb-8 text-center">
          Your next stay is just a click away.
        </p>
        <div className="bg-blue-100 rounded-xl px-6 py-4 mb-8">
          <span className="text-blue-800 font-bold text-xl">
            Coming Soon
          </span>
        </div>
        <form className="w-full max-w-sm flex flex-col items-center">
          <input
            type="email"
            placeholder="Enter your email for updates"
            className="w-full px-4 py-2 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 text-gray-900"
          />
          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 rounded-lg transition duration-200"
          >
            Notify Me
          </button>
        </form>
      </div>
      <footer className="mt-10 text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} BookStay24. All rights reserved.
      </footer>
    </div>
  );
};

export default Page;