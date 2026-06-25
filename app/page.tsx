import Image from "next/image";
import heroImg from '@/public/Hero-Image.png';
import { ArrowRight, Printer, Download, Users, Zap, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-white text-black overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 border-b-2 border-black bg-white">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000001a_1px,transparent_1px),linear-gradient(to_bottom,#0000001a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>

        <div className="relative mx-auto max-w-7xl flex flex-col-reverse md:flex-row items-center justify-between gap-16 md:gap-8">
          <div className="flex-1 space-y-8 z-10">
            <div className="inline-block px-4 py-2 border-2 border-black bg-[#D4AF37] text-black font-black uppercase tracking-widest text-sm shadow-[4px_4px_0_0_#000]">
              The #1 3D Printing Community
            </div>

            <h1 className="text-6xl md:text-8xl font-black uppercase leading-none tracking-tight">
              Print <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-black" style={{ WebkitTextStroke: '3px black', color: 'white' }}>
                Anything
              </span>
              <br /> Anywhere
            </h1>

            <p className="text-xl md:text-2xl font-medium max-w-lg leading-relaxed text-gray-800 border-l-4 border-black pl-4">
              Join thousands of makers. Download, share, and print the best 3D models on the internet. No limits.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 text-xl font-bold bg-black border-2 border-black text-white transition-transform hover:-translate-y-1 hover:translate-x-1 shadow-[6px_6px_0_0_#D4AF37] hover:shadow-[0px_0px_0_0_#D4AF37] cursor-pointer">
                Explore Models <ArrowRight strokeWidth={3} />
              </button>
              <button className="px-8 py-4 text-xl font-bold bg-white border-2 border-black text-black transition-transform hover:-translate-y-1 hover:translate-x-1 shadow-[6px_6px_0_0_#000] hover:shadow-[0px_0px_0_0_#000] cursor-pointer">
                Join Community
              </button>
            </div>
          </div>

          <div className="flex-1 w-full flex justify-center md:justify-end z-10">
            {/* Image Container with neo-brutalist styling */}
            <div className="relative w-full max-w-[450px] aspect-square bg-white border-4 border-black shadow-[16px_16px_0_0_#000] p-6 flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-tr from-gray-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <Image
                src={heroImg}
                alt="3D Printing Hero"
                width={450}
                className="object-contain transition-transform duration-500 group-hover:scale-105 z-0"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b-2 border-black bg-black text-white py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-16 font-black uppercase tracking-widest text-lg md:text-2xl text-center">
          <span>100K+ Models</span>
          <Star className="text-[#D4AF37] hidden md:block" size={32} fill="#D4AF37" />
          <span>50K+ Makers</span>
          <Star className="text-[#D4AF37] hidden md:block" size={32} fill="#D4AF37" />
          <span>1M+ Downloads</span>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 border-b-2 border-black bg-[#fafafa]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-black uppercase max-w-2xl leading-none">
              Why Choose PrintBase?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Feature 1 */}
            <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0_0_#000] hover:-translate-y-2 hover:shadow-[16px_16px_0_0_#000] transition-all cursor-default flex flex-col h-full">
              <div className="w-16 h-16 bg-[#D4AF37] border-2 border-black flex items-center justify-center mb-8 shadow-[4px_4px_0_0_#000]">
                <Download size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black uppercase mb-4">Unlimited DLs</h3>
              <p className="text-lg font-medium leading-relaxed">Access our entire library without restrictions. Download high-quality STL files instantly for your next print.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#D4AF37] border-4 border-black p-8 shadow-[12px_12px_0_0_#000] hover:-translate-y-2 hover:shadow-[16px_16px_0_0_#000] transition-all cursor-default flex flex-col h-full">
              <div className="w-16 h-16 bg-white border-2 border-black flex items-center justify-center mb-8 shadow-[4px_4px_0_0_#000]">
                <Users size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black uppercase mb-4">Maker Community</h3>
              <p className="text-lg font-medium leading-relaxed">Connect with experts, share your prints, and get feedback on your latest 3D designs from fellow makers.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-black text-white border-4 border-black p-8 shadow-[12px_12px_0_0_#D4AF37] hover:-translate-y-2 hover:shadow-[16px_16px_0_0_#D4AF37] transition-all cursor-default flex flex-col h-full">
              <div className="w-16 h-16 bg-white text-black border-2 border-white flex items-center justify-center mb-8 shadow-[4px_4px_0_0_#D4AF37]">
                <Zap size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black uppercase mb-4">Fast & Reliable</h3>
              <p className="text-lg font-medium text-gray-300 leading-relaxed">Our platform is built for speed. Preview models in 3D right in your browser without lag.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center bg-white">
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-10">
          <div className="inline-block p-6 border-4 border-black bg-[#D4AF37] shadow-[8px_8px_0_0_#000] mb-4">
            <Printer size={64} strokeWidth={2} />
          </div>
          <h2 className="text-5xl md:text-7xl font-black uppercase leading-none">
            Ready to start printing?
          </h2>
          <p className="text-2xl font-medium max-w-2xl text-gray-800">
            Create an account today and get access to thousands of premium 3D models.
          </p>
          <button className="px-12 py-6 mt-8 text-2xl font-black uppercase tracking-widest bg-black text-white border-4 border-black transition-transform hover:-translate-y-2 hover:translate-x-2 shadow-[12px_12px_0_0_#D4AF37] hover:shadow-[0px_0px_0_0_#D4AF37] cursor-pointer">
            Sign Up Now
          </button>
        </div>
      </section>
    </main>
  );
}
