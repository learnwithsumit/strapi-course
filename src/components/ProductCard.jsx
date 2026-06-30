import React from "react";
import { Link } from "react-router";
import { Heart, ArrowRight } from "lucide-react";
import { useStrapi } from "../context/StrapiContext";
import NeoButton from "./NeoButton";

const ProductCard = ({ product }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useStrapi();
  const wishlisted = isInWishlist(product.id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // Assign distinct colors to categories for branding variety
  const categoryColors = {
    Keyboards: "bg-neo-yellow",
    Audio: "bg-neo-teal",
    "Desk Setup": "bg-neo-pink",
    Accessories: "bg-white",
  };

  const badgeColor = categoryColors[product.category] || "bg-white";

  return (
    <div className="bg-white border-4 border-black shadow-neo-lg hover:shadow-neo-xl hover:-translate-x-1 hover:-translate-y-1 transition-all duration-150 flex flex-col h-full relative group">
      {/* Product Image Container */}
      <div className="relative border-b-4 border-black overflow-hidden h-52 bg-neo-gray">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Category Badge */}
        <span className={`absolute top-4 left-4 border-2 border-black px-3 py-1 font-display font-black text-xs uppercase shadow-neo-sm ${badgeColor}`}>
          {product.category}
        </span>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-4 right-4 p-2 border-2 border-black shadow-neo-sm hover:translate-y-0.5 transition-all bg-white text-black active:translate-y-1`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-5 h-5 stroke-[3] ${
              wishlisted ? "fill-neo-pink text-black" : "text-black"
            }`}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-display font-black text-xl hover:text-neo-blue transition-colors">
              <Link to={`/products/${product.id}`}>{product.name}</Link>
            </h3>
          </div>
          
          <div className="font-display font-black text-2xl text-black mb-3">
            ${product.price}
          </div>

          <p className="text-neo-muted font-sans font-semibold text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          <Link to={`/products/${product.id}`} className="block w-full">
            <NeoButton variant="white" size="sm" className="w-full justify-between">
              <span>Explore Gear</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </NeoButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
