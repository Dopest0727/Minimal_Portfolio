import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";

function Hero() {
  const lettersRef = useRef([]);
  const dotRef = useRef(null);

  useEffect(() => {
    // Animate HELLO letters one by one
    gsap.fromTo(
      lettersRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power3.out",
        stagger: 0.2, // delay between each letter
      }
    );

    // Drop the dot from the top of viewport
    gsap.fromTo(
      dotRef.current,
      { y: -window.innerHeight }, // start above screen
      {
        y: 0,
        duration: 2,
        ease: "bounce.out",
        delay: 1.25, // wait until HELLO starts animating
      }
    );
  }, []);

  const text = "HELLO";

  return (
    <section className="w-screen h-screen bg-white dark:bg-black flex flex-col items-center justify-center py-12 px-6">
      <h1 className="text-black lg:text-9xl dark:text-white font-semibold font-['montserrat'] text-center flex items-center justify-center">
        {text.split("").map((letter, index) => (
          <span
            key={index}
            ref={(el) => (lettersRef.current[index] = el)}
            className="inline-block"
          >
            {letter}
          </span>
        ))}
        <span ref={dotRef} className="text-orange-500 ml-1 inline-block">
          .
        </span>
      </h1>
      <h1 className="lg:text-8xl text-black font-['esteban'] font-thin">
        &#40; I'm Maurii &#41;
      </h1>
    </section>
  );
}

export default Hero;
