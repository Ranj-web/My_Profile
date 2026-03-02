/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Facebook, Mail } from 'lucide-react';

// Matrix Background Component
const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; // Start at random negative y positions
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.1)'; // Deep navy/black background #020617 with opacity for trail
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#10b981'; // Emerald green
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    let animationFrameId: number;
    let lastDrawTime = 0;
    const fps = 30;
    const interval = 1000 / fps;

    const render = (timestamp: number) => {
      if (timestamp - lastDrawTime > interval) {
        draw();
        lastDrawTime = timestamp;
      }
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      columns = Math.floor(width / fontSize);
      drops = [];
      for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 bg-slate-950"
    />
  );
};

// Typing Animation Hook
const useTypingAnimation = (words: string[], typingSpeed = 100, deletingSpeed = 50, pauseTime = 1500) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[loopNum % words.length];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
        if (text.length === currentWord.length) {
          timer = setTimeout(() => setIsDeleting(true), pauseTime);
        }
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
};

export default function App() {
  const titles = ["B.Tech CSE Student", "Aspiring Learner", "AI Enthusiast"];
  const typedText = useTypingAnimation(titles);

  const email = "ranjanwahengbam73@gmail.com";

  return (
    <div className="min-h-screen font-sans text-slate-200 flex items-center justify-center p-4 relative overflow-hidden">
      <MatrixBackground />

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-5xl p-8 md:p-12 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
        
        {/* Left: Content */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <div className="space-y-2">
            <h2 className="text-emerald-400 font-medium tracking-wider uppercase text-sm">I am</h2>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              Ranjan Wahengbam
            </h1>
            <div className="h-8 md:h-10 flex items-center justify-center md:justify-start">
              <span className="text-xl md:text-2xl text-cyan-400 font-mono">
                &gt; {typedText}
                <span className="animate-pulse">_</span>
              </span>
            </div>
          </div>

          <p className="text-slate-400 leading-relaxed max-w-lg text-sm md:text-base">
            Passionate about building efficient, scalable software and exploring the frontiers of Artificial Intelligence. Always learning, always coding.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-4">
            <a href="https://github.com/Ranj-web" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300 group">
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://www.linkedin.com/in/ranjan-wahengbam-a88bb9334" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300 group">
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://www.facebook.com/lily.wahengbam.5" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300 group">
              <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href={`mailto:${email}`}
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300 group cursor-pointer"
              title="Send Email"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        {/* Right: Profile Photo */}
        <div className="relative flex-shrink-0 group">
          <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-2xl animate-pulse group-hover:bg-emerald-400/40 transition-all duration-300"></div>
          <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-br from-emerald-400 to-cyan-500 animate-[spin_10s_linear_infinite]">
            <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden animate-[spin_10s_linear_infinite_reverse] relative">
              <img 
                src="https://i.postimg.cc/J42sWMMN/Photo.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center z-10">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Ranjan Wahengbam. All rights reserved.
        </p>
        <a 
          href="https://github.com/Ranj-web/My_Profile" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors"
        >
          View on GitHub →
        </a>
      </footer>
    </div>
  );
}
