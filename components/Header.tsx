"use client";

import Link from 'next/link';
import logo from '@/public/logo.svg'
import mobileLogo from '@/public/icon.svg'
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b-2 border-black bg-white relative z-50">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="flex items-center justify-center w-12 h-12 border-2 border-black bg-[#D4AF37] text-black shadow-[4px_4px_0_0_#000] group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform group-hover:shadow-[0px_0px_0_0_#000]">
            <Image src={logo} alt="logo" width={32} height={32} className='hidden md:flex' />
            <Image src={mobileLogo} alt="mobile-logo" width={32} height={32} className='md:hidden' />
          </div>
          <span className="text-2xl font-black tracking-widest uppercase">PrintBase</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center font-bold uppercase tracking-wider text-sm">
          <Link href="/models" className="hover:text-[#D4AF37] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-black hover:after:w-full after:transition-all">
            Models
          </Link>
          <Link href="/community" className="hover:text-[#D4AF37] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-black hover:after:w-full after:transition-all">
            Community
          </Link>
          <Link href="/about" className="hover:text-[#D4AF37] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-black hover:after:w-full after:transition-all">
            About
          </Link>
        </nav>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/login" className="font-bold uppercase tracking-wider text-sm hover:text-[#D4AF37] transition-colors">
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2.5 text-sm font-black uppercase tracking-widest text-white bg-black border-2 border-black transition-transform hover:-translate-y-1 hover:translate-x-1 shadow-[4px_4px_0_0_#D4AF37] hover:shadow-[0px_0px_0_0_#D4AF37]"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center p-2 border-2 border-black bg-[#D4AF37] text-black transition-transform hover:-translate-y-1 hover:translate-x-1 shadow-[4px_4px_0_0_#000] hover:shadow-[0px_0px_0_0_#000]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 flex flex-col bg-white border-b-4 border-black shadow-[0_8px_0_0_rgba(0,0,0,1)]">
          <nav className="flex flex-col p-6 gap-6 font-black uppercase tracking-widest text-xl">
            <Link 
              href="/models" 
              className="border-b-2 border-transparent hover:border-black w-fit transition-all hover:text-[#D4AF37]"
              onClick={() => setIsOpen(false)}
            >
              Models
            </Link>
            <Link 
              href="/community" 
              className="border-b-2 border-transparent hover:border-black w-fit transition-all hover:text-[#D4AF37]"
              onClick={() => setIsOpen(false)}
            >
              Community
            </Link>
            <Link 
              href="/about" 
              className="border-b-2 border-transparent hover:border-black w-fit transition-all hover:text-[#D4AF37]"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            
            <div className="flex flex-col gap-4 mt-6 pt-6 border-t-2 border-black">
              <Link 
                href="/login" 
                className="w-full py-4 text-center border-2 border-black bg-white hover:-translate-y-1 hover:translate-x-1 shadow-[4px_4px_0_0_#000] hover:shadow-[0px_0px_0_0_#000] transition-all"
                onClick={() => setIsOpen(false)}
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="w-full py-4 text-center text-white bg-black border-2 border-black hover:-translate-y-1 hover:translate-x-1 shadow-[4px_4px_0_0_#D4AF37] hover:shadow-[0px_0px_0_0_#D4AF37] transition-all"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
