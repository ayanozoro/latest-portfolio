
import React, { useEffect, useRef } from "react";
import ProjectCard from "../ProjectCard";
import { motion } from "framer-motion";
const Projects = () => {
  const frontendCanvasRef = useRef(null);
  const fullstackCanvasRef = useRef(null);
  const upcomingCanvasRef = useRef(null);

  const frontendProjects = [
    {
      image: "/MoviesWatch.jpeg",
      tags: "Frontend",
      title: "Movies Watch",
      description:
        "A movie discovery app using the TMDB API with search, trending movies, and detailed information about each movie.",
      github: "https://github.com/ayanozoro/MovieApp",
      live: "https://moviesworld2u.netlify.app/",
    },
    {
      image: "/urlsort.png",
      tags: "Frontend",
      title: "URL Shortener",
      description:
        "A URL shortener app that allows users to shorten long URLs and track click statistics. Built with React and Node.js.",
      github: "https://github.com/ayanozoro/MovieApp",
      live: "https://moviesworld2u.netlify.app/",
    },
  ];

  const fullstackProjects = [
    {
      image: "/openmesh.png",
      tags: "Full Stack",
      title: "OpenMesh",
      description:
        "Privacy-first, peer-to-peer local file sharing platform. Share files, folders, and text across devices on your local network — no cloud storage, no accounts, no limits.",
      github: "https://github.com/ayanozoro/openMesh",
      live: "https://open-local-share.netlify.app/",
    },
    {
      image: "/collab.png",
      tags: "Full Stack",
      title: "Collab Board",
      description:
        "A real-time collaborative workspace allowing multiple users to plan projects on an interactive board with built-in live audio sharing.",
      github: "https://github.com/ayanozoro/collab-board",
      live: "https://college-club-jade.vercel.app/",
    },
    {
      image: "/clgevnt.png",
      tags: "Full Stack",
      title: "College Event Management System",
      description:
        "A comprehensive event management platform for colleges, featuring event creation, registration, and real-time updates. Built with React, Node.js, and MongoDB.",
      github: "https://github.com/ayanozoro/collegeClub",
      live: "https://college-club-jade.vercel.app/",
    },
    {
      image: "https://tse3.mm.bing.net/th/id/OIP.mBiUh6nShdoFAAdSd8R4eQHaHa?r=0&cb=thfvnext&pid=ImgDet&w=199&h=199&c=7&dpr=1.3&o=7&rm=3",
      tags: "Full Stack",
      title: "Real-Time Chat Application",
      description:
        "A real-time chat app with WebSockets and MongoDB supporting instant messaging, authentication, and dark/light mode.",
      github: "https://github.com/ayanozoro/chat-application",
      live: "https://chat-on-4fl9.onrender.com/login",
    }
  ];

  const upcomingProjects = [
    {
      image: "/taskreminder.jpg",
      tags: "Upcoming",
      title: "Taskreminder App",
      description:
        "A task reminder app that allows users to create, manage, and receive notifications for their tasks. Built with React, Node.js, and MongoDB.",
      github: "", // placeholder
      live: "", // placeholder
    },

  ];

  // 🔥 Wave Canvas Animation
  const initWaveCanvas = (canvasRef) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let time = 0;

    const waveData = Array.from({ length: 8 }).map(() => ({
      value: Math.random() * 0.5 + 0.1,
      targetValue: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.02 + 0.01,
    }));

    function resizeCanvas() {
      if (!canvas) return;
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    }

    function updateWaveData() {
      waveData.forEach((data) => {
        if (Math.random() < 0.01) data.targetValue = Math.random() * 0.7 + 0.1;
        const diff = data.targetValue - data.value;
        data.value += diff * data.speed;
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      waveData.forEach((data, i) => {
        const freq = data.value * 7;
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x++) {
          const nx = (x / canvas.width) * 2 - 1;
          const px = nx + i * 0.04 + freq * 0.03;
          const py =
            Math.sin(px * 10 + time) *
            Math.cos(px * 2) *
            freq *
            0.1 *
            ((i + 1) / 8);
          const y = ((py + 1) * canvas.height) / 2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const intensity = Math.min(1, freq * 0.3);
        const r = 79 + intensity * 100;
        const g = 70 + intensity * 130;
        const b = 229;
        ctx.lineWidth = 1 + i * 0.3;
        ctx.strokeStyle = `rgba(${r},${g},${b},0.6)`;
        ctx.shadowColor = `rgba(${r},${g},${b},0.5)`;
        ctx.shadowBlur = 5;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });
    }

    function animate() {
      time += 0.02;
      updateWaveData();
      draw();
      requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    return () => window.removeEventListener("resize", resizeCanvas);
  };

  useEffect(() => {
    const cleanup1 = initWaveCanvas(frontendCanvasRef);
    const cleanup2 = initWaveCanvas(fullstackCanvasRef);
    const cleanup3 = initWaveCanvas(upcomingCanvasRef);
    return () => {
      cleanup1 && cleanup1();
      cleanup2 && cleanup2();
      cleanup3 && cleanup3();
    };
  }, []);

  return (
    <div className="relative w-full h-full mt-20 mb-20 z-0" id="projects">
      {/* Main Heading */}
      <div className="text-4xl font-extrabold text-white tracking-wide text-center mb-16 relative z-10">
        <span className="text-indigo-300">My</span> Projects
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-3 rounded-full" />
      </div>

      {/* Section Template */}
      {[
        { ref: frontendCanvasRef, title: "Frontend Projects", color: "text-indigo-300", data: frontendProjects },
        { ref: fullstackCanvasRef, title: "Full Stack Projects", color: "text-pink-300", data: fullstackProjects },
        { ref: upcomingCanvasRef, title: "Upcoming Projects 🚀", color: "text-purple-300", data: upcomingProjects },
      ].map((section, idx) => (
        <section
          key={idx}
          className="relative w-full min-h-[60vh] mb-24 px-4 sm:px-8 lg:px-16"
        >
          {/* 🔥 Canvas behind content */}
          <canvas
            ref={section.ref}
            className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          />

          {/* Content above canvas */}
          <div className="relative z-10">
            <h2
              className={`text-2xl sm:text-3xl font-semibold ${section.color} mb-10 `}
            >
              {section.title}
            </h2>

            {/* ✅ Responsive flex grid */}
            <div className="flex flex-wrap justify-center gap-6">
              {section.data.map((project, idx) => (
                <motion.div
                  key={idx}
                  className="w-full sm:w-[45%] lg:w-[40%] flex justify-center flex-grow"
                  animate={{
                    y: ["0%", "-3%", "0%"], // floating effect
                    rotate: ["0deg", "1deg", "0deg"], // subtle rotation
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      ))}
    </div>
  );
};

export default Projects;
