import React from "react";

export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-6">About Us</h2>

        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Welcome to our BookStore! We are passionate about delivering knowledge,
          imagination, and inspiration through books. Our mission is to create a
          space where readers of all ages can explore a wide range of genres,
          from fiction to self-help, academics to personal development.
        </p>

        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          With a user-friendly interface and a growing collection of books, we
          aim to provide a smooth and enjoyable reading experience. Whether you
          are a student, a professional, or simply a book lover, we have
          something for everyone.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="p-5 border rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-700">
              To become a trusted and innovative online bookstore that inspires
              learning and creativity across the globe.
            </p>
          </div>

          <div className="p-5 border rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-700">
              To make books accessible to everyone and promote a culture of
              continuous learning and personal growth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}