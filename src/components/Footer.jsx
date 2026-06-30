import React from "react";
import { Link } from "react-router";
import { Award, Code2, Link2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t-4 border-black px-4 sm:px-8 py-10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Course Credits and Info */}
        <div className="text-center md:text-left">
          <h2 className="font-display font-black text-2xl uppercase mb-1">
            Pick<span className="bg-black text-white px-1.5 py-0.5 ml-1">Hub</span>
          </h2>
          <p className="text-neo-muted font-sans font-bold text-sm max-w-md">
            Prepared exclusively for the <span className="text-black underline font-black">Strapi API Crash Course</span> featured on the <span className="text-black font-black">Learn with Sumit</span> platform.
          </p>
        </div>

        {/* Newsletter Subscription */}
        <div className="w-full max-w-xs text-left">
          <h4 className="font-display font-black text-sm uppercase mb-2">
            Subscribe for Gear Drops
          </h4>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-grow bg-white text-black font-sans font-semibold text-xs border-3 border-black px-3 py-2 focus:outline-none focus:bg-neo-yellow placeholder:text-gray-500"
            />
            <button
              type="submit"
              className="bg-neo-yellow text-black font-display font-black text-xs uppercase border-3 border-black px-4 py-2 hover:-translate-x-0.5 hover:-translate-y-0.5 shadow-neo-sm active:translate-x-0 active:translate-y-0 active:shadow-none transition-all"
            >
              Join
            </button>
          </form>
        </div>

        {/* Links & Credits */}
        <div className="flex flex-col items-center md:items-end gap-2 text-sm font-display font-black uppercase">
          <a
            href="https://learnwithsumit.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-neo-teal text-black border-2 border-black px-3 py-1.5 shadow-neo-sm hover:translate-y-0.5 active:translate-y-1 transition-all"
          >
            <span>Learn With Sumit</span>
            <Link2 className="w-4 h-4 stroke-[3]" />
          </a>
          <span className="text-xs text-neo-muted font-sans font-bold mt-1">
            &copy; {new Date().getFullYear()} PickHub. All Rights Reserved.
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
