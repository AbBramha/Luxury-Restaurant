"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SignatureDishProps {
  title: string;
  description: string;
  videoSrc: string;
  align: "left" | "right";
  subtitle: string;
  videoClassName?: string;
  bgImageSrc?: string;
}

export default function SignatureDish({
  title,
  description,
  videoSrc,
  align,
  subtitle,
  videoClassName,
  bgImageSrc,
}: SignatureDishProps) {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in and slide up text
      gsap.fromTo(
        textRef.current?.children as unknown as Element[],
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 65%",
          },
        }
      );

      // Plate rotation speed linked to scroll trigger
      gsap.to(videoRef.current, {
        rotation: 45,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Slide in plate from screen edge
      gsap.fromTo(
        videoContainerRef.current,
        {
          x: align === "left" ? -80 : 80,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 70%",
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [align]);

  return (
    <section
      ref={container}
      className="py-12 lg:py-20 relative w-full overflow-hidden flex items-center"
    >
      {/* Immersive background texture for the section */}
      {bgImageSrc && (
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
          <img
            src={bgImageSrc}
            alt="Section background flooring"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div
          className={cn(
            "flex flex-col lg:flex-row items-center justify-between gap-12 w-full",
            align === "right" && "lg:flex-row-reverse"
          )}
        >
          {/* Plate Container - Blends half-offscreen with gold concentric outlines */}
          <div
            ref={videoContainerRef}
            className={cn(
              "w-full lg:w-[48%] flex items-center relative",
              align === "left" ? "lg:justify-start" : "lg:justify-end"
            )}
          >
            {/* Concentric Charger Plate Rings (Luxury Gold Outlines) */}
            <div className="relative p-4 md:p-6 rounded-full border border-primary/10 bg-primary/[0.01] backdrop-blur-sm transition-transform duration-[2000ms] hover:scale-102">
              <div className="rounded-full border border-primary/25 p-3 bg-primary/[0.02]">
                <div className="rounded-full border border-primary/45 p-2 bg-primary/[0.03] shadow-[0_0_50px_rgba(212,175,55,0.05)]">
                  
                  {/* Rotating Plate Video */}
                  <div className="relative aspect-square rounded-full overflow-hidden shadow-2xl shadow-black/80 w-[260px] sm:w-[360px] md:w-[440px] lg:w-[420px] xl:w-[460px] bg-muted/20 border border-primary/70">
                    <video
                      ref={videoRef}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className={cn("w-full h-full object-cover", videoClassName || "scale-[1.05]")}
                    >
                      <source src={videoSrc} type="video/mp4" />
                    </video>
                    {/* Inner shadow/reflection overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10 pointer-events-none rounded-full" />
                    <div className="absolute inset-0 rounded-full ring-1 ring-primary/40 pointer-events-none" />
                  </div>

                </div>
              </div>
            </div>

            {/* Subtle light candle ambient glow matching dish side */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/[0.04] rounded-full blur-[100px] -z-10" />
          </div>

          {/* Editorial Content Side - Dark luxury glassmorphic card for perfect contrast */}
          <div
            ref={textRef}
            className="w-full lg:w-[38%] xl:w-[36%] flex flex-col justify-center p-8 md:p-12 rounded-3xl bg-black/65 border border-primary/15 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-6 block font-medium">
              {subtitle}
            </span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-extralight mb-8 leading-[1.15] text-white tracking-tight">
              {title}
            </h2>
            <p className="text-base md:text-lg text-foreground/80 font-light leading-relaxed mb-10">
              {description}
            </p>
            <div className="flex items-center space-x-6">
              <div className="h-[1px] w-20 bg-primary/45" />
              <span className="uppercase text-xs tracking-[0.2em] text-foreground/45 font-medium">
                Signature Collection
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
