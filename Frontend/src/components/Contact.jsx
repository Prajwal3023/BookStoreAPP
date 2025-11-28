import React from "react";


export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">
        <h2 className="text-3xl font-bold mb-6 text-center">Contact Us</h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="mb-2 font-semibold">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 font-semibold">Subject</label>
            <input
              type="text"
              placeholder="Subject"
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 font-semibold">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          <div className="md:col-span-2 flex justify-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 duration-200"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}