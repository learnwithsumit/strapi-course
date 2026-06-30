import { FilterX, RotateCcw, Search } from "lucide-react";
import { useState } from "react";
import NeoButton from "../components/NeoButton";
import NeoInput from "../components/NeoInput";
import ProductCard from "../components/ProductCard";
import { useStrapi } from "../context/StrapiContext";

const categories = ["All", "Keyboards", "Audio", "Desk Setup", "Accessories"];

const Directory = () => {
  const { products, loading } = useStrapi();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products locally based on category and search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || 
      product.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      (product.name?.toLowerCase().includes(search.toLowerCase()) || false) ||
      (product.description?.toLowerCase().includes(search.toLowerCase()) || false);
    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
  };

  return (
    <div className="space-y-10">
      
      {/* Premium Hero Banner */}
      <section className="bg-neo-teal border-4 border-black p-8 sm:p-12 shadow-neo-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-neo-pink border-4 border-black rotate-12 z-0 opacity-20 pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-display font-black text-4xl sm:text-6xl uppercase leading-none tracking-tight mb-4">
            LEVEL UP YOUR DESK SETUP.
          </h2>
          <p className="font-sans font-extrabold text-black text-base sm:text-lg mb-6 leading-relaxed">
            Discover hand-picked workspace accessories, high-performance mechanical keyboards, and premium desktop gear. Designed to elevate your focus, aesthetics, and coding comfort.
          </p>
          <div className="flex flex-wrap gap-2 text-xs uppercase font-display font-black text-black">
            <span className="bg-white border-2 border-black px-3 py-1 shadow-neo-sm">
              Free Express Delivery
            </span>
            <span className="bg-neo-yellow border-2 border-black px-3 py-1 shadow-neo-sm">
              2 Year Warranty
            </span>
            <span className="bg-neo-pink border-2 border-black px-3 py-1 shadow-neo-sm">
              Premium Build Quality
            </span>
          </div>
        </div>
      </section>

      {/* Catalog Search & Category Filters */}
      <section className="bg-white border-4 border-black p-6 shadow-neo space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="w-full md:max-w-md">
            <label htmlFor="search" className="sr-only">Search products</label>
            <NeoInput
              id="search"
              placeholder="Search gear by name, keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={Search}
            />
          </div>

          {/* Reset Filters Button (only shows when filters are active) */}
          {(search || selectedCategory !== "All") && (
            <NeoButton
              variant="white"
              size="sm"
              onClick={handleResetFilters}
              className="w-full md:w-auto"
            >
              <RotateCcw className="w-4 h-4 stroke-3" />
              <span>Reset Filters</span>
            </NeoButton>
          )}
        </div>

        {/* Category Pill Buttons */}
        <div className="flex flex-wrap gap-2 border-t-2 border-dashed border-black pt-4">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  px-4 py-2 font-display font-black text-sm uppercase border-2 border-black transition-all shadow-neo-sm hover:translate-y-0.5 active:translate-y-1
                  ${isActive ? "bg-neo-yellow text-black" : "bg-white text-black hover:bg-neo-gray"}
                `}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Display Catalog */}
      <section>
        {loading ? (
          /* Loading State Skeleton */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white border-4 border-black shadow-neo-lg p-5 space-y-4 animate-pulse"
              >
                <div className="bg-neo-gray border-b-4 border-black h-48 -mx-5 -mt-5"></div>
                <div className="h-6 bg-neo-gray border-2 border-black w-2/3"></div>
                <div className="h-8 bg-neo-gray border-2 border-black w-1/3"></div>
                <div className="h-12 bg-neo-gray border-2 border-black w-full"></div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty Search/Filter State */
          <div className="bg-white border-4 border-black p-12 text-center shadow-neo-lg max-w-xl mx-auto space-y-6">
            <div className="mx-auto w-16 h-16 border-4 border-black bg-neo-pink flex items-center justify-center shadow-neo-sm">
              <FilterX className="w-8 h-8 stroke-3 text-black" />
            </div>
            <div>
              <h3 className="font-display font-black text-2xl uppercase mb-2">
                No Gear Found
              </h3>
              <p className="text-neo-muted font-sans font-bold text-sm">
                No products match your search query "{search}" under the {selectedCategory} category. Try clearing your filters to see the full collection.
              </p>
            </div>
            <NeoButton variant="yellow" size="md" onClick={handleResetFilters} className="mx-auto">
              <span>View All Products</span>
            </NeoButton>
          </div>
        )}
      </section>

    </div>
  );
};

export default Directory;
