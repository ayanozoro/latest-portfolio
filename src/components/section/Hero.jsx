import React from "react";
import { motion } from "framer-motion";
import { Button } from "../nurui/button";
import { ArrowRight, CodeXml, Github, Linkedin, Mail } from "lucide-react";
import { MorphingTextBadge } from "../magicui/morphing-text";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const handleScroll = (href) => {
  const target = document.querySelector(href);

  if (target) {
    gsap.to(window, {
      duration: 2,
      scrollTo: {
        y: target,
        offsetY: 30,
      },
      ease: "power2.inOut",
    });
  }
};

const Hero = () => {
  const texts = [
    "Full Stack Developer",
    "Software Engineer",
    "Open Source Contributor",
    "Performance-Driven Coder",
    "Lifelong Learner",
    "Tech Enthusiast",
    "Problem Solver",
  ];

  return (
    <section className="relative pb-20 min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Blur Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-60 h-60 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>

        <div className="absolute top-40 right-10 w-60 h-60 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="absolute bottom-20 left-1/4 w-60 h-60 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Container */}
      <div className="container mx-auto px-4 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center order-1 lg:order-2"
        >
          <div className="relative group">
            
            {/* Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition duration-500"></div>

            {/* Image */}
            <img
              className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.5)] hover:scale-105 transition-all duration-500"
              src="/myimg.png"
              alt="Mohit Uniyal"
            />

            {/* Online Status */}
            <div className="absolute bottom-6 right-6 w-6 h-6 bg-green-500 border-4 border-black rounded-full animate-pulse"></div>
          </div>
        </motion.div>

        {/* TEXT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-6 text-center lg:text-left order-2 lg:order-1"
        >
          {/* Badge */}
          <MorphingTextBadge texts={texts} />

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Hi, I&apos;m{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400">
              Mohit Uniyal
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            🚀 I’m a developer passionate about crafting secure, scalable,
            and modern digital experiences. I combine creativity, problem
            solving, and performance-focused engineering to build impactful
            web applications and interactive solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center lg:justify-start">
            
            <button
              onClick={() => handleScroll("#projects")}
              className="w-full sm:w-auto"
            >
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 flex items-center gap-2 justify-center w-full hover:scale-105 transition-transform duration-300">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
            </button>

            <button
              onClick={() => handleScroll("#contact")}
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                className="border-zinc-700 text-pink-500 justify-center w-full hover:bg-zinc-900"
              >
                Contact Me
              </Button>
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 pt-4 justify-center lg:justify-start flex-wrap">
            {[
              {
                href: "https://github.com/ayanozoro",
                icon: Github,
                label: "GitHub",
              },
              {
                href: "https://www.linkedin.com/in/mohit-uniyal-428b2b298/",
                icon: Linkedin,
                label: "LinkedIn",
              },
              {
                href: "mailto:mohituniyal925@gmail.com",
                icon: Mail,
                label: "Email",
              },
              {
                href: "https://leetcode.com/u/anonymous_code_ole/",
                icon: CodeXml,
                label: "Leetcode",
              },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 text-zinc-400 hover:text-white transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </Button>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;