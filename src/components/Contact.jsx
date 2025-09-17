import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-12 px-6 bg-white dark:bg-black">
      <h2 className="text-3xl font-semibold text-center mb-12">
        Get in <span className="text-orange-500">Touch</span>
      </h2>

      <form className="max-w-lg mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 border rounded-lg dark:bg-gray-900 dark:text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 border rounded-lg dark:bg-gray-900 dark:text-white"
        />
        <textarea
          rows="5"
          placeholder="Your Message"
          className="p-3 border rounded-lg dark:bg-gray-900 dark:text-white"
        />
        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
