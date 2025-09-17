import React from "react";

function Footer() {
  return (
    <footer className="py-12 px-6 bg-gray-100 dark:bg-gray-900">
      <div className="flex justify-center space-x-6 mb-6">
        <a
          href="https://github.com/Dopest0727"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
            className="w-6 h-6 hover:opacity-70 transition"
            alt="GitHub"
          />
        </a>
        <a
          href="https://linkedin.com/in/YOURNAME"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
            className="w-6 h-6 hover:opacity-70 transition"
            alt="LinkedIn"
          />
        </a>
        <a href="mailto:maurii@trepunkter.com">
          <span className="text-gray-600 dark:text-gray-300 hover:text-orange-500 transition">
            ✉️
          </span>
        </a>
      </div>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Maurii. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
