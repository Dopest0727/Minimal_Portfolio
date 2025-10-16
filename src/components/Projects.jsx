import React from "react";
import betterAuthImg from "../assets/project-photos/MAURI_AUTH.png";
import taskImg from "../assets/project-photos/MAURII_TASK.png";

const projects = [
  {
    title: "BetterAuth by Maurii",
    description: "Lorem",
    link: "https://fempunktertravel.netlify.app/",
    code: "https://github.com/Dopest0727/project-chatbot",
    tags: ["NextJS", "Typescrypt", "TailwindCSS", "Prisma"],
    img: betterAuthImg,
  },
  {
    title: "TaskManager by Maurii",
    description: "Lorem.",
    link: "https://sexpunkterwho.netlify.app/",
    code: "https://github.com/Dopest0727/project-guess-who",
    tags: ["NextJS", "Typescrypt", "TailwindCSS", "API"],
    img: taskImg,
  },
  {
    title: "Weather App",
    description:
      "The goal for this project was to fetch data from weather APIs and display today’s weather + 5 day forecast.",
    link: "https://minimalist-weather-app.netlify.app/",
    code: "https://github.com/Dopest0727/weather-app/tree/main/project-weather-app-master-2",
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Guess Who",
    description:
      "The goal for this project was to create a copy of the popular game 'Guess Who'.",
    link: "https://sexpunkterwho.netlify.app/",
    code: "https://github.com/Dopest0727/project-guess-who",
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
];

const otherProjects = [
  {
    title: "News site",
    description:
      "A responsive newspaper site about EDM, including a header, a main article, and a grid of news posts.",
    link: "https://trepunkter.netlify.app/",
    code: "https://github.com/Dopest0727/project-news-site",
    tags: ["HTML5", "CSS3"],
  },
  {
    title: "Music Releases",
    description:
      "A Spotify clone fetching data from Spotify to display the latest releases.",
    link: "https://sjupunkter-releases.netlify.app/",
    code: "https://github.com/Dopest0727/project-music-releases",
    tags: ["JavaScript", "React", "CSS3"],
  },
  {
    title: "Github Tracker",
    description:
      "Used Github’s API to fetch data about my repos and display them elegantly.",
    link: "https://sjupunktertracker.netlify.com/",
    code: "https://github.com/Dopest0727/project-github-tracker",
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
];

const Projects = () => {
  return (
    <section className="w-screen bg-white py-12 px-6">
      {/* Featured Projects */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold">
          Featured <span className="text-orange-500">Projects</span>
        </h2>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition overflow-hidden"
          >
            {/* Project Image */}
            <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-400">
              <img
                src={project.img}
                alt={project.title}
                className="object-cover object-top h-full w-full"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Project Title */}
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>

              {/* Description */}
              <p className="text-gray-600 mb-4">{project.description}</p>

              {/* Links */}
              <div className="flex items-center gap-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-500 font-medium hover:underline"
                >
                  Live Demo
                </a>
              </div>

              {/* Tags */}
              <div className="flex gap-2 mt-4 flex-wrap">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto"
                >
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                    alt="GitHub"
                    className="w-6 h-6 hover:opacity-70"
                  />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Projects */}
      <div className="text-center mt-20 mb-10">
        <h3 className="text-2xl font-semibold">Other Projects</h3>
      </div>
      <div className="space-y-8 max-w-4xl mx-auto">
        {otherProjects.map((project, index) => (
          <div
            key={index}
            className="border-b border-gray-200 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium text-gray-800 hover:text-orange-500"
              >
                {project.title}
              </a>
              <p className="text-gray-600">{project.description}</p>
            </div>
            <div className="flex items-center gap-3 mt-3 sm:mt-0">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-700"
                >
                  {tag}
                </span>
              ))}
              <a href={project.code} target="_blank" rel="noopener noreferrer">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  alt="GitHub"
                  className="w-5 h-5 hover:opacity-70"
                />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
