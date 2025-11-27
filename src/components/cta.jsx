import React, { useRef, useState } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import OptInForm from './OptInForm';

import { PlayIcon, PauseIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/outline';
import Images from '../constants';
gsap.registerPlugin(ScrollTrigger);

const Cta = () => {
  const videoRef = useRef(null);
  const formRef = useRef(null); // ref for the form
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.dhamal',
        start: 'top 60%',
        end: 'bottom 20%',
        scrub: true,
        markers: false,
      },
    });

    // animate video
    tl.fromTo(videoRef.current,
      { opacity: 0, scale: 0.5 },
      { opacity: 1, scale: 1, duration: 1 }
    );

    // animate form at the same time (slide in from right + scale)
    tl.fromTo(formRef.current,
      { opacity: 0, x: 100, scale: 0.5 },
      { opacity: 1, x: 0, scale: 1, duration: 1 },
      "<" // "<" means start at the same time as previous animation
    );

    // reverse animation on scroll out (optional)
    tl.to(videoRef.current, { opacity: 0, scale: 0.5, duration: 1 });
   
  });

  const togglePlayPause = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="dhamal grid grid-cols-1 md:grid-cols-2 gap-4 h-screen">
      <div className="relative h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          className="w-full md:w-[35vw] h-full object-cover rounded-lg scale-50 opacity-0"
          src={Images.Reel}
        />
        <div className="absolute bottom-4 left-4 flex gap-4 bg-black bg-opacity-40 p-2 rounded">
          <button onClick={togglePlayPause} className="text-white w-8 h-8">
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button onClick={toggleMute} className="text-white w-8 h-8">
            {isMuted ? <SpeakerXMarkIcon /> : <SpeakerWaveIcon />}
          </button>
        </div>
      </div>

      <div ref={formRef} className="flex items-center justify-center h-full">
        <OptInForm />
      </div>
    </div>
  );
};

export default Cta;