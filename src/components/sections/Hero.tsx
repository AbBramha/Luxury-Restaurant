"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Star } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Setup initial states
      gsap.set(textRef.current?.children as unknown as Element[], {
        y: 40,
        opacity: 0,
      });
      gsap.set(videoContainerRef.current, {
        opacity: 0,
        scale: 1.1,
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(videoContainerRef.current, {
        opacity: 1,
        scale: 1,
        duration: 2.5,
      }).to(
        textRef.current?.children as unknown as Element[],
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.25,
        },
        "-=1.8"
      );

      // Deep cinematic parallax on scroll
      gsap.to(videoRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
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
      className="relative min-h-screen w-full flex items-center overflow-hidden"
    >
      {/* Background Video Canvas covering whole screen - highly visible at 100% brightness */}
      <div
        ref={videoContainerRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden"
      >
        {/* Soft bottom-up transition fade only at the bottom edge, leaving the rest of the video fully bright */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60" />
        
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover origin-center scale-105"
        >
          <source src="/Videos/Hero section video final.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Floating subtle ambient candlelight glow behind text */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[130px] z-10 pointer-events-none animate-pulse duration-[8000ms]" />

      <div className="w-full max-w-[1500px] mr-auto ml-0 pl-6 lg:pl-12 xl:pl-20 pr-6 relative z-20 pt-24 pb-20 lg:pb-28">
        {/* Left Aligned Content with massive luxury whitespace */}
        <div
          ref={textRef}
          className="w-full lg:w-[60%] flex flex-col justify-center space-y-5 md:space-y-6"
        >
          {/* Michelin Stars Rating Badge with deep drop shadow for legibility */}
          <div className="flex items-center space-x-3 text-primary text-sm uppercase tracking-[0.3em] font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            <div className="flex space-x-1">
              {[1, 2, 3].map((i) => (
                <Star key={i} className="w-4 h-4 fill-primary stroke-none" />
              ))}
            </div>
            <span className="text-white">Three Michelin Stars</span>
          </div>

          {/* Heading with drop-shadow to pop over the vivid background video */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-extralight leading-[1.15] tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
            Elevating <br />
            <span className="text-primary italic font-serif">Culinary</span> <br />
            Artistry.
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-white/95 font-light max-w-xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Experience calm luxury and cinematic drama at Dubai&apos;s most exclusive rooftop destination. A symphony of flavors above the clouds.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-5 max-w-md sm:max-w-none">
            <Link
              href="#reservations"
              className="px-10 py-5 bg-primary text-background font-semibold tracking-widest uppercase text-xs hover:bg-white transition-all duration-500 text-center shadow-lg shadow-black/35 hover:scale-105 duration-300 transform"
            >
              Reserve Table
            </Link>
            <Link
              href="#menu"
              className="px-10 py-5 border border-white/40 text-white font-semibold tracking-widest uppercase text-xs hover:border-primary hover:text-primary transition-all duration-500 text-center backdrop-blur-md bg-black/20 hover:scale-105 duration-300 transform"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
