import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductDetails from "@/components/ProductDetails";
import ProductExtendedInfo from "@/components/ProductExtendedInfo";
import ProductCarousel from "@/components/ProductCarousel";


export default function Home() {
   const mockProducts = [
        { id: 1, name: "Rose Gold Earrings with alloy", price: 1999, originalPrice: 2999, reviews: 4, tag: "BestSeller", image: "https://placehold.co/300x400/fff0f0/c53030?text=Item" },
        { id: 2, name: "Rose Gold Earrings with alloy", price: 1999, originalPrice: 2999, reviews: 4, tag: "BestSeller", image: "https://placehold.co/300x400/fff0f0/c53030?text=Item" },
        { id: 3, name: "Rose Gold Earrings with alloy", price: 1999, originalPrice: 2999, reviews: 4, tag: "BestSeller", image: "https://placehold.co/300x400/fff0f0/c53030?text=Item" },
        { id: 4, name: "Rose Gold Earrings with alloy", price: 1999, originalPrice: 2999, reviews: 4, tag: "BestSeller", image: "https://placehold.co/300x400/fff0f0/c53030?text=Item" },

    ];
  return (
   <>
     <div className="bg-white font-sans">
            <Header />
            <main>
                <ProductDetails />
                {/* <ProductExtendedInfo /> */}
                <ProductCarousel title="Similar to this" products={mockProducts} />
                <ProductCarousel title="Top picks for you" products={mockProducts} />
            </main>
            <Footer />
        </div>
   </>
  );
}
