'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from "next/image";
import LogoTakeout from "@/components/LogoTakeout";
import InlineDragon from "@/components/InlineDragon";
import Starburst from "@/components/Starburst";

export default function Home() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Thanks. We\'ll reply soon.');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white text-primary">
      {/* Header */}
      <header className="border-b border-primary">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-primary font-display font-bold text-xl hover:underline">
            TAKEOUT CREATIVE
          </Link>
          <nav className="flex space-x-8">
            <a href="#work" className="text-primary font-body font-medium hover:underline">Work</a>
            <a href="#about" className="text-primary font-body font-medium hover:underline">About</a>
            <a href="#contact" className="text-primary font-body font-medium hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="bg-white text-[#E41513]">
        {/* HERO */}
        <section className="mx-auto max-w-[920px] px-6 md:px-10 pt-10 md:pt-16 pb-8 md:pb-12">
          <div className="flex flex-col items-center text-center gap-4 md:gap-6">
            <Image
              src="/images/takeoutlogo2.png"
              alt="Takeout Creative logo"
              width={800}
              height={800}
              priority
              className="w-[200px] sm:w-[280px] md:w-[320px] h-auto"
            />
            <h1 className="font-extrabold tracking-tight text-2xl sm:text-3xl md:text-4xl">
              Cinematic brand films. Sound. Editing.
            </h1>
            <p className="text-[#0B8F4D] font-medium">
              LA roots in KC — we make launches that feel like movies.
            </p>
            
            {/* YouTube Video */}
            <div className="w-full max-w-[720px] mt-8">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/WzVSx2kUEgo?si=scIrj-rnJG9Kdmz9" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* MENU */}
        <section
          id="menu"
          className="mx-auto max-w-[760px] px-4 py-16 md:py-20 text-[#E41513]"
        >
          <div className="border border-[#E41513] bg-white p-10 md:p-14 flex flex-col items-center">
            {/* Header */}
            <h2 className="font-extrabold text-3xl md:text-4xl tracking-tight uppercase mb-10">
              Takeout Creative Menu
            </h2>

            {/* Menu List */}
            <ul className="w-full max-w-[480px] space-y-8 md:space-y-10 font-extrabold text-2xl md:text-3xl tracking-wide">
              <li className="flex justify-between items-center border-b border-[#E41513] pb-2">
                <span className="font-extrabold text-xl md:text-2xl tracking-widest">01</span>
                <div className="flex-1 mx-4 h-[2px] bg-[#E41513]"></div>
                <span>VIDEO</span>
              </li>

              <li className="flex justify-between items-center border-b border-[#E41513] pb-2">
                <span className="font-extrabold text-xl md:text-2xl tracking-widest">02</span>
                <div className="flex-1 mx-4 h-[2px] bg-[#E41513]"></div>
                <span>SOUND</span>
              </li>

              <li className="flex justify-between items-center pb-2">
                <span className="font-extrabold text-xl md:text-2xl tracking-widest">03</span>
                <div className="flex-1 mx-4 h-[2px] bg-[#E41513]"></div>
                <span>EDITING</span>
              </li>
            </ul>

            {/* Contact Section */}
            <div className="w-full max-w-[480px] mt-12 md:mt-16">
              {/* Divider Line */}
              <div className="h-[2px] bg-[#E41513] mb-8 md:mb-10"></div>
              
              {/* Contact Title */}
              <h3 className="font-extrabold text-2xl md:text-3xl tracking-tight uppercase text-center text-[#E41513] mb-4">
                CONTACT US!
              </h3>
              
              {/* Contact Subtitle */}
              <p className="text-center italic text-[#0B8F4D] text-lg md:text-xl">
                Fresh projects served daily —{" "}
                <a 
                  href="mailto:deliveredbytakeout@gmail.com" 
                  className="underline hover:no-underline transition-all duration-200"
                >
                  deliveredbytakeout@gmail.com
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-primary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-primary font-body font-medium">
            © 2025 Takeout Creative. Kansas City.
          </p>
        </div>
      </footer>
    </div>
  );
}