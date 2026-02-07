import React, { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border-dark bg-background-dark/80 backdrop-blur-md">
      <div className="px-4 md:px-10 py-3 max-w-[1200px] mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3 text-white">
          <div className="size-8 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined !text-3xl">token</span>
          </div>
          <h2 className="text-white text-xl font-bold font-display">
            NexusHost
          </h2>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            <a className="text-white/80 hover:text-white text-sm font-medium" href="#features">Features</a>
            <a className="text-white/80 hover:text-white text-sm font-medium" href="#pricing">Pricing</a>
            <a className="text-white/80 hover:text-white text-sm font-medium" href="#">Support</a>
            <a className="text-white/80 hover:text-white text-sm font-medium" href="#">Login</a>
          </div>

          <button className="rounded-xl h-10 px-5 bg-primary hover:bg-primary-hover text-white text-sm font-bold">
            Get Started
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
