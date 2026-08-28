import { Link } from "react-router";
import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface Product {
  id: string;
  name: string;
  tier: string;
  price: number;
  currency: string;
  billing_type: string;
  description: string;
  features: string[];
  is_active: boolean;
  sort_order: number;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, "products"), orderBy("sort_order", "asc"));
        const snapshot = await getDocs(q);
        const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(fetched);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0A0B0E]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#12141A] border border-[#22252D] flex items-center justify-center animate-pulse">
            <span className="text-white font-bold font-serif">TH</span>
          </div>
          <div className="h-1 w-24 bg-[#12141A] rounded-full overflow-hidden">
             <div className="h-full bg-[#F27D26] w-1/2 animate-[spin_2s_linear_infinite]" style={{ transformOrigin: 'left' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const mainProducts = products.filter(p => p.tier !== "addon");
  const addons = products.filter(p => p.tier === "addon");

  return (
    <div className="py-24 sm:py-32 bg-[#0A0B0E] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-6xl mb-6">Our Products & Services</h1>
          <p className="text-base sm:text-xl text-[#888]">Comprehensive Web3 and AI solutions tailored to your scale.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {mainProducts.map((product) => (
            <div key={product.id} className={`flex flex-col rounded-3xl p-8 relative ${product.id === 'pro' ? 'bg-[#12141A] border border-[#F27D26]/30 shadow-[0_0_30px_-5px_rgba(242,125,38,0.1)] transform md:-translate-y-2' : 'bg-[#12141A] border border-[#22252D] hover:border-white/10 transition-colors'}`}>
              {product.id === 'pro' && (
                <>
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#F27D26]/0 via-[#F27D26] to-[#F27D26]/0" />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F27D26] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                    Popular
                  </div>
                </>
              )}
              <h3 className="text-2xl font-serif text-white">{product.name}</h3>
              <p className="mt-4 text-[#888] text-sm leading-relaxed flex-1">{product.description}</p>
              
              <div className="my-8">
                <div className="flex items-baseline gap-x-2">
                  <span className="text-3xl font-serif text-white tracking-tight">{formatCurrency(product.price)}</span>
                  {product.billing_type === "monthly" && <span className="text-sm font-semibold text-[#888]">/mo</span>}
                  {product.billing_type === "one-time" && <span className="text-sm font-semibold text-[#888]">one-time</span>}
                </div>
              </div>
              
              <ul className="mb-10 space-y-4">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-[#F27D26] mr-3" />
                    <span className="text-sm text-[#e0e0e0] leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto">
                <Link to={`/products/${product.id}`} className="block">
                  <Button variant={product.id === "pro" ? "default" : "outline"} className="w-full" size="lg">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {addons.length > 0 && (
          <div className="mt-32 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl tracking-tight text-white mb-4">Add-ons & Consulting</h2>
              <p className="text-[#888]">Specialized upgrades for your project.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addons.map(addon => (
                <div key={addon.id} className="bg-[#12141A] rounded-3xl border border-[#22252D] p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:border-white/10 transition-colors">
                  <div>
                    <h3 className="text-xl font-serif text-white">{addon.name}</h3>
                    <p className="mt-3 text-[#888] text-sm max-w-md leading-relaxed">{addon.description}</p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end w-full sm:w-auto">
                    <div className="flex items-baseline gap-x-2 mb-6">
                      <span className="text-3xl font-serif tracking-tight text-white">{formatCurrency(addon.price)}</span>
                      {addon.billing_type === "per-session" && <span className="text-sm font-semibold text-[#888]">/session</span>}
                    </div>
                    <Link to={`/products/${addon.id}`} className="w-full">
                      <Button variant="outline" className="w-full">Learn More</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
