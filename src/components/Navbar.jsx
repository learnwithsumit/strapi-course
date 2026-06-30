import React from "react";
import { NavLink, Link } from "react-router";
import { Heart, LayoutGrid, Award } from "lucide-react";
import { useStrapi } from "../context/StrapiContext";

const Navbar = () => {
  const { wishlist } = useStrapi();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-4 border-black px-4 sm:px-8 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Course References */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Link to="/" className="group">
            <h1 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tighter bg-neo-yellow text-black border-4 border-black px-4 py-1.5 shadow-neo hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-neo-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
              Pick<span className="bg-black text-white px-2 py-0.5 ml-1">Hub</span>
            </h1>
          </Link>
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="border-2 border-black bg-neo-teal text-black font-display font-black text-[10px] uppercase px-2 py-0.5 shadow-neo-sm">
              Strapi API Crash Course
            </span>
            <span className="text-[10px] text-neo-muted font-bold mt-0.5">
              Featured on <a href="https://learnwithsumit.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-neo-blue">Learn with Sumit</a>
            </span>
          </div>
        </div>

        {/* Navigation Actions */}
        <nav className="flex items-center gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `
              flex items-center gap-2 border-3 border-black px-4 py-2 font-display font-black text-sm uppercase transition-all shadow-neo-sm hover:translate-y-0.5 active:translate-y-1
              ${isActive ? "bg-neo-yellow text-black" : "bg-white text-black hover:bg-neo-gray"}
            `}
          >
            <LayoutGrid className="w-4 h-4 stroke-[3]" />
            <span>Catalog</span>
          </NavLink>

          <NavLink
            to="/wishlist"
            className={({ isActive }) => `
              flex items-center gap-2 border-3 border-black px-4 py-2 font-display font-black text-sm uppercase transition-all shadow-neo-sm hover:translate-y-0.5 active:translate-y-1
              ${isActive ? "bg-neo-pink text-black" : "bg-white text-black hover:bg-neo-gray"}
            `}
          >
            <div className="relative">
              <Heart className="w-4 h-4 stroke-[3]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-3.5 -right-3.5 bg-black text-neo-yellow text-[9px] font-black border-2 border-black rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </div>
            <span>Wishlist</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
