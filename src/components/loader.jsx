import { useEffect, useRef } from "react";
import gsap from "gsap";
import Logo from "../assets/logo.png";

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const logoRef = useRef(null);
  const textRefs = useRef([]);

  textRefs.current = [];

  const addToRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: onComplete, // Notify App when loader is done
    });

    // Animate logo in
    tl.fromTo(
      logoRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Animate text in
    tl.fromTo(
      textRefs.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power2.out" },
      "-=0.5"
    );

    // Hold for a moment
    tl.to({}, { duration: 0.5 });

    // **Fly down animation**
    tl.to(loaderRef.current, {
      y: "100%",   // positive moves it down
      duration: 1,
      ease: "power2.inOut",
    });
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50"
    >
      <img
        ref={logoRef}
        src={Logo}
        alt="Logo"
        className="w-32 h-32 mb-6 opacity-0"
      />
      <div className="flex space-x-2 text-2xl font-bold">
        {"LOADING".split("").map((letter, i) => (
          <span
            ref={addToRefs}
            key={i}
            className="text-purple-600 opacity-0"
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Loader;