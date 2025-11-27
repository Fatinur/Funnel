import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Images from "../constants";

gsap.registerPlugin(ScrollTrigger);

const TheGsap = () => {
  const box = useRef(null);
  const ImgRef =useRef(null)


  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: box.current,
        start: "top 60%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
    });

    tl.to(box.current, {
      backgroundColor: "#3d0e46", //purple
      ease: "none"
    })
    
    tl.to(box.current, {
      backgroundColor: "#fbfafc", //white
      ease: "none"
    }) 


       gsap.to('.golGol' ,{
        scrollTrigger:{
          trigger: box.current,
        start: "top 70%",
        end: "bottom 100%",
        scrub: true,
        markers: false,
        },
           x: "110vh",
            opacity:1,
            duration:1.5,
            stagger:0.5,



       })

    const te = gsap.timeline({
      scrollTrigger: {
        trigger: box.current,
        start: "top 60%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
    });

    te.to(ImgRef.current, {
      opacity:1,
      scale:1,
    })
    
    te.to(ImgRef.current, {
     opacity:0,
      scale:0.5,
    }) 
  
  
  
  
  })

   

  return (
<div
  ref={box}
  className="h-[140vh] w-full bg-white flex justify-center items-center px-6"
>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center">

    {/* TEXT SIDE */}
    <div className="textsFloating space-y-6 md:space-y-8 -translate-x-[110vh]">

      <div className="text-4xl md:text-5xl font-bold tracking-tight leading-snug 
                      bg-gradient-to-r from-purple-700 to-indigo-500 bg-clip-text text-transparent drop-shadow-sm
                      golGol">
        Stuck With the Same Problems?
      </div>

      <div className="text-4xl md:text-5xl font-bold tracking-tight leading-snug 
                      bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm
                      golGol">
        Want To Break Free?
      </div>

      <div className="text-4xl md:text-5xl font-bold tracking-tight leading-snug 
                      bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent drop-shadow-sm
                      golGol">
        Wield Your Wings
      </div>

    </div>

    {/* IMAGE */}
    <div>
      <img
        ref={ImgRef}
        src={Images.Purple}
        alt="Image"
        className="opacity-0 scale-50 drop-shadow-2xl rounded-xl"
      />
    </div>

  </div>
</div>
  );
};

export default TheGsap;