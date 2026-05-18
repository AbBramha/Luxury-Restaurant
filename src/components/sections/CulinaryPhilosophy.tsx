"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CulinaryPhilosophy() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax text
      gsap.to(textRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Video scale parallax effect (Slightly zoomed in further)
      gsap.to(videoRef.current, {
        scale: 1.25,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-32 w-full"
    >
      {/* Cinematic loop background at 100% visibility (No dark overlays) - Zoomed to 1.08 */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.08]"
        >
          <source src="/Videos/Infinite_cinematic_loop.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Floating editorial text card matching the signature dishes layout */}
      <div className="container relative z-10 mx-auto px-6 lg:px-12">
        <div
          ref={textRef}
          className="max-w-4xl mx-auto text-center p-8 sm:p-12 md:p-16 rounded-3xl bg-black/65 border border-primary/15 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        >
          <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.4em] mb-8 block font-medium">
            Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight mb-10 leading-[1.2] italic text-white tracking-tight">
            "Our culinary vision is a relentless pursuit of perfection, honoring tradition while embracing the avant-garde."
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-[1px] h-16 sm:h-20 bg-primary/45 mb-6" />
            <p className="text-xs sm:text-sm text-foreground/60 uppercase tracking-[0.3em] font-medium">
              Executive Chef
            </p>
          </div>
        </div>
      </div>

      {/* Exquisite golden laser-thin bottom divider (Fades out beautifully to transparent on left/right) */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20 shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
    </section>
  );
}
