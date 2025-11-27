import { useState, useEffect, useRef } from "react";
import { ShoppingCartIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Images from "../constants";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const logoRef = useRef();
  const videoRef = useRef();
  const textRef = useRef();
  const buttonsRef = useRef();
  const navRef = useRef();

  useEffect(() => {
    // Floating subtle pulse on logo
    gsap.to(logoRef.current, {
      scale: 1.15,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "power1.inOut",
    });

    const mq = window.matchMedia("(min-width: 1024px)"); // lg breakpoint

    const setVideoPosition = () => {
      if (mq.matches) {
        // Desktop: floating video
        gsap.set(videoRef.current, {
          position: "fixed",
          top: "90px",
          right: "5%",
          width: "55vw",
          maxWidth: "650px",
          zIndex: 1000,
          borderRadius: "20px",
        });
      } else {
        // Mobile: video in normal flow
        gsap.set(videoRef.current, {
          position: "relative",
          width: "100%",
          borderRadius: "20px",
        });
      }
    };

    setVideoPosition();
    mq.addEventListener("change", setVideoPosition);

    // -----------------------------
    // SCROLL ANIMATION (both mobile and desktop)
    // -----------------------------
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "+=450",
        scrub: 1.2,
      }
    });

    if (mq.matches) {
      // Desktop: float shrink + move to top right
      tl.to(videoRef.current, {
        scale: 0.15,
        opacity: 0,
        top: "10px",
        right: "10px",
        borderRadius: "12px",
        ease: "power2.out",
      }, 0);
    } else {
      // Mobile: slide up and shrink in place
      tl.to(videoRef.current, {
        scale: 0.9,
        opacity: 0,
        y: -80,
        borderRadius: "12px",
        ease: "power2.out",
      }, 0);
    }

    // Common animations for logo, nav, buttons, text
    tl.to(navRef.current, { opacity: 0 }, 0)
      .to(buttonsRef.current, { x: -80, opacity: 0 }, 0)
      .to(logoRef.current, {
        scale: 1,
      }, 0)
      .to(textRef.current, {
        x: mq.matches ? -150 : 0,
        opacity: 0,
      }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      mq.removeEventListener("change", setVideoPosition);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav
        ref={navRef}
        className="flex items-center justify-between px-6 py-4 w-full z-[90] fixed top-0 left-0 bg-white/80 backdrop-blur-md shadow-sm"
      >
        <div className="flex items-center space-x-4">
          <img
            ref={logoRef}
            src={Images.Logo}
            alt="Logo"
            className="h-14 object-contain"
          />

          <div ref={buttonsRef} className="hidden md:flex space-x-8 font-semibold">
            <a href="#shop" className="hover:text-yellow-500 transition">Shop</a>
            <a href="#about" className="hover:text-yellow-500 transition">About</a>
            <a href="#contact" className="hover:text-yellow-500 transition">Contact</a>
            <ShoppingCartIcon className="w-6 h-6" />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <XMarkIcon className="w-7 h-7" />
            ) : (
              <Bars3Icon className="w-7 h-7" />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN */}
      {isOpen && (
        <div className="fixed top-20 left-0 w-full bg-white shadow-lg z-[99] flex flex-col items-center py-5 space-y-5 md:hidden">
          <a href="#shop" className="font-semibold hover:text-yellow-500">Shop</a>
          <a href="#about" className="font-semibold hover:text-yellow-500">About</a>
          <a href="#contact" className="font-semibold hover:text-yellow-500">Contact</a>
          <ShoppingCartIcon className="w-6 h-6" />
        </div>
      )}

      {/* HERO CONTENT */}
      <div className="flex flex-col lg:flex-row items-start justify-start px-6 lg:px-20 pt-40 gap-12">

        {/* VIDEO */}
        <div
          ref={videoRef}
          className="flex-1 w-full z-[1000] pointer-events-none"
        >
          <video
            className="w-full object-cover rounded-2xl shadow-xl"
            playsInline
            autoPlay
            muted
            loop
          >
            <source src={Images.Anim} type="video/mp4" />
          </video>
        </div>

        {/* TEXT */}
        <div
          ref={textRef}
          className="flex-1 max-w-xl relative z-20 mt-6 lg:mt-0"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            Step into the life you're meant to lead
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed">
            The signature WOW Factor Method™ integrates well-being, ownership, and worth
            to help you reclaim your power, deepen self-trust, and build alignment across all areas of life.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
