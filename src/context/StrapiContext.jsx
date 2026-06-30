import { createContext, useContext, useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_STRAPI_API_URL;
const BASE_URL = API_URL.replace("/api", "");

const StrapiContext = createContext(null);

export const StrapiProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const [guestId] = useState(() => {
    let id = localStorage.getItem("pickhub_guest_id");
    if (!id) {
      id = `guest_${Math.random().toString(36).substring(2, 11)}`;
      localStorage.setItem("pickhub_guest_id", id);
    }
    return id;
  });

  // Load products and wishlist on start (only 1 useEffect)
  useEffect(() => {
    getProducts();
    getWishlist();
  }, []);

  // 1. Get all products catalog (mocked with network delay)
  const getProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/products?populate=*`);
      const json = await res.json();

      const mapped = json.data.map(item => ({
        id: item.documentId,
        name: item.name,
        price: item.price,
        description: item.description,
        category: item.category,
        image: item.image ? `${BASE_URL}${item.image.url}` : "",
        rating: item.rating,
        inStock: item.inStock,
        features: item.features || [],
      }))

      setProducts(mapped);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Fetch Wishlist Items for Guest User from localStorage
  const getWishlist = async () => {
    try {
      const res = await fetch(`${API_URL}/wishlist-items?filters[guestId][$eq]=${guestId}&populate[product][populate]=image`);
      const json = await res.json();

      const items = json.data.map(item => {
        const prod = item.product;
        if (!prod) return null;
        return {
          id: prod.documentId,
          name: prod.name,
          price: prod.price,
          description: prod.description,
          category: prod.category,
          image: prod.image ? `${BASE_URL}${prod.image.url}` : "",
          rating: prod.rating,
          inStock: prod.inStock,
          features: prod.features || [],
          wishlistItemId: item.documentId
        }
      }).filter(Boolean);

      setWishlist(items);
    } catch (error) {
      console.error("Error loading wishlist:", error);
    }
  };

  // 3. Add Item to Wishlist
  const addToWishlist = async (product) => {
    try {
      const res = await fetch(`${API_URL}/wishlist-items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: { guestId, product: product.id }
        })
      })

      if (res.ok) getWishlist()
    } catch (error) {
      console.error("Error adding to wishlist:", error);
    }
  };

  // 4. Remove Item from Wishlist
  const removeFromWishlist = async (productId) => {
    const item = wishlist.find(i => i.id === productId);
    try {
      const res = await fetch(`${API_URL}/wishlist-items/${item.wishlistItemId}`, {
        method: "DELETE"
      })
      if (res.ok) setWishlist(prev => prev.filter(i => i.id !== productId));
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  return (
    <StrapiContext.Provider
      value={{
        products,
        wishlist,
        guestId,
        loading,
        getProducts,
        getWishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </StrapiContext.Provider>
  );
};

export const useStrapi = () => useContext(StrapiContext);
