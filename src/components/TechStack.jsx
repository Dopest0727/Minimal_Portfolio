import React from "react";

const stack = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "TailwindCSS",
  "NextJS",
  "TypeScript",
  "NodeJS",
  "ExpressJS",
  "MongoDB",
  "Git",
];

function TechStack() {
  return (
    <section id="stack" className="py-12 px-6 bg-white dark:bg-black">
      <h2 className="text-3xl font-semibold text-center mb-12">
        Tech <span className="text-orange-500">Stack</span>
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {stack.map((tech, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-sm text-gray-700 dark:text-gray-200 font-medium"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}

export default TechStack;
