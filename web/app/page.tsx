"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import bgImage from "@/public/images/header1.jpg";
import logo from "@/public/images/Peak_logo_v2.png";
import peakLogo from "@/public/images/Peak_logo.png";

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const animationTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(animationTimer);
      clearTimeout(loadingTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden bg-zinc-950">
        
        <div className="absolute inset-0 z-10 animate-glint bg-size-[200%_100%] bg-linear-to-r from-zinc-950 via-blue-900/40 to-zinc-950 opacity-100" />

        <div className={`relative z-20 flex flex-col items-center justify-center transform transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <div className="relative w-58 h-58 mb-8 flex items-center justify-center">
            <Image 
                src={peakLogo} 
                alt="logo" 
                priority
                className="w-full h-full object-contain filter drop-shadow(0 0 10px rgba(255,255,255,0.5))"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-black text-slate-900 dark:text-white transition-colors duration-500">
      
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-b from-slate-900/80 via-slate-900/60 to-slate-50 dark:to-black z-10" />
          <Image src={bgImage} alt="Background" fill className="object-cover" />
        </div>

        <nav 
          className={`fixed top-0 w-full flex items-center justify-between px-12 z-50 transition-all duration-300 ${
            isScrolled 
              ? "bg-zinc-150/90 backdrop-blur-md" 
              : "bg-transparent"
          }`}
        >
          <div className="flex items-center">
            <Link href="/">
              <Image
                src={logo}
                alt="logo"
                priority
                className="object-contain w-24 h-24"
              />
            </Link>
          </div>
          <div className="flex gap-6 items-center">
            <Link 
              href="/auth/signin" 
              className="hover:underline text-white text-sm font-bold transition-all"
            >
              Log in
            </Link>
            <Link 
              href="/auth/signup" 
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-purple-600/30 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </nav>

        <div className={`relative z-20 container mx-auto px-6 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight italic">
            WELCOME TO <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-purple-600">PEAK</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-200 text-lg md:text-xl mb-10 leading-relaxed">
            Your gateway to seamless interaction within the Physical Education Department 
            of the University of Colombo. Book state-of-the-art facilities and engage 
            with our vibrant sports community.
          </p>
          <Link 
            href="/dashboard" 
            className="inline-block bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-10 py-4 font-bold rounded-lg transition-all duration-300"
          >
            MAKE A RESERVATION NOW
          </Link>
        </div>
      </section>

      <section className="py-24 px-6 bg-white dark:bg-zinc-950">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6 uppercase italic">What We Offer</h2>
              <div className="h-1.5 w-20 bg-purple-600 mb-6" />
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                At Peak, we offer top-notch sports facilities including a spacious ground, 
                a modern indoor stadium, and well-maintained tennis courts. Our venues are 
                perfect for training, competitions, and recreational activities.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=400" className="rounded-xl shadow-md transform hover:scale-105 transition-transform" />
              <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400" className="rounded-xl shadow-md mt-8 transform hover:scale-105 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-50 dark:bg-black">
        <div className="container mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-4 italic uppercase">Our Facilities</h2>
          <p className="max-w-3xl mx-auto text-slate-500">State-of-the-art equipment and spaces designed for optimal performance.</p>
        </div>
        
        <div className="container mx-auto grid md:grid-cols-3 gap-8">
          <FacilityCard 
            image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"
            title="Multi-functional Ground"
            desc="Well-maintained expansive area perfect for various sports and events with quality turf."
          />
          <FacilityCard 
            image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"
            title="Strength Hall"
            desc="Fully-equipped facility designed for strength training, conditioning, and personal development."
          />
          <FacilityCard 
            image="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600"
            title="Indoor Stadium"
            desc="Versatile facility with modern amenities and high-quality courts for indoor athletics."
          />
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 border-b border-slate-800 pb-12 mb-8">
          <div>
            <div className="text-2xl font-black italic mb-6">PEAK<span className="text-purple-500">SPORTS</span></div>
            <p className="text-slate-400 max-w-sm">
              © 2024 Physical Education Department, University of Colombo. Fostering a vibrant community for wellness.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-center gap-4">
            <p className="font-bold uppercase tracking-widest text-sm">Follow Us</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-purple-600 cursor-pointer transition-colors">FB</div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 cursor-pointer transition-colors">IG</div>
            </div>
          </div>
        </div>
        <p className="text-center text-slate-500 text-xs uppercase tracking-tighter">Powered by Next.js & .NET</p>
      </footer>
    </div>
  );
}

function FacilityCard({ image, title, desc }: { image: string, title: string, desc: string }) {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="p-8">
        <h3 className="text-xl font-bold mb-3 italic">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}