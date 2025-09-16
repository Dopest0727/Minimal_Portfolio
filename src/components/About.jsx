import React from "react";
import Photo from "../assets/PF_MAURII_PRO.jpg";

function About() {
  return (
    <section className="w-screen h-auto bg-white flex justify-center px-4 py-16">
      <div className="flex flex-col max-w-2xl items-center text-center">
        {/* Profile Image */}
        <img
          src={Photo}
          alt="Maurii"
          className="rounded-full mb-8 w-62 h-62 object-cover border-4 border-orange-500 shadow-lg"
        />

        {/* Intro Text */}
        <p className="text-lg leading-relaxed text-gray-700 font-light">
          Hi! 👋 I’m <span className="font-semibold text-black">Maurii</span>, a{" "}
          <span className="text-orange-500 font-medium">
            frontend developer
          </span>{" "}
          based in Stockholm. Welcome to my portfolio! I made this space to
          track my progress throughout the year. I’ve always been a creative
          person — whether it’s music or art — and that naturally made me fall
          in love with coding. The creative side of coding is huge, and the
          possibilities are truly endless.
        </p>
      </div>
    </section>
  );
}

export default About;
