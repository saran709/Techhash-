import { Link } from "react-router";
import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
    return <div className="flex h-[60vh] items-center justify-center">Loading products...</div>;
  }

  const mainProducts = products.filter(p => p.tier !== "addon");
  const addons = products.filter(p => p.tier === "addon");

  return (
    <div className="py-24 bg-[#050505] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">Our Products & Services</h1>
          <p className="mt-4 text-sm sm:text-lg text-[#888]">Comprehensive Web3 and AI solutions tailored to your scale.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {mainProducts.map((product) => (
            <div key={product.id} className={`flex flex-col rounded-lg border p-6 transition-colors ${product.id === 'pro' ? 'bg-[#111] border-[#F27D26] shadow-[0_0_15px_rgba(242,125,38,0.1)] relative overflow-hidden' : 'bg-[#111] border-[#222] hover:border-[#333]'}`}>
              {product.id === 'pro' && (
                <div className="absolute top-0 right-0 bg-[#F27D26] text-black text-[10px] uppercase font-bold px-3 py-1 rounded-bl-sm">Popular</div>
              )}
              <h3 className="text-xl font-bold text-white">{product.name}</h3>
              <p className="mt-4 text-[#888] text-sm flex-1">{product.description}</p>
              
              <div className="my-8">
                <div className="flex items-baseline gap-x-2">
                  <span className="text-3xl font-mono text-white tracking-tight">{formatCurrency(product.price)}</span>
                  {product.billing_type === "monthly" && <span className="text-[10px] font-bold text-[#F27D26] uppercase">/mo</span>}
                  {product.billing_type === "one-time" && <span className="text-[10px] font-bold text-[#888] uppercase">one-time</span>}
                </div>
              </div>
              
              <ul className="mb-8 space-y-3 text-sm text-[#e5e5e5]">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className="h-4 w-4 flex-shrink-0 text-[#F27D26] mr-3 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto">
                <Link to={`/products/${product.id}`} className="block">
                  <Button variant={product.id === "pro" ? "default" : "outline"} className="w-full">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {addons.length > 0 && (
          <div className="mt-24">
            <h2 className="font-serif text-2xl tracking-tight text-white mb-8 border-b border-[#222] pb-4">Add-ons & Consulting</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addons.map(addon => (
                <div key={addon.id} className="bg-[#0a0a0a] rounded-lg border border-[#222] p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{addon.name}</h3>
                    <p className="mt-2 text-[#888] text-sm max-w-md">{addon.description}</p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end w-full sm:w-auto">
                    <div className="flex items-baseline gap-x-2 mb-4">
                      <span className="text-2xl font-mono tracking-tight text-white">{formatCurrency(addon.price)}</span>
                      {addon.billing_type === "per-session" && <span className="text-[10px] font-bold text-[#F27D26] uppercase">/session</span>}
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
