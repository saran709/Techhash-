import { Link } from "react-router";
import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface Product {
  id: string;
  name: string;
  tier: string;
  price: number;
  currency: string;
  billing_type: string;
  description: string;
  features: string[];
  sort_order: number;
}

export default function Pricing() {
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
        console.error("Error fetching pricing", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="flex h-[60vh] items-center justify-center">Loading pricing...</div>;
  }

  const mainProducts = products.filter(p => p.tier !== "addon");
  const addons = products.filter(p => p.tier === "addon");

  return (
    <div className="py-24 bg-[#050505] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">Transparent Pricing</h1>
          <p className="mt-4 text-sm sm:text-lg text-[#888]">Choose the right plan for your team's needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mainProducts.map((product) => (
            <div key={product.id} className={`flex flex-col rounded-lg p-6 relative ${product.id === 'pro' ? 'bg-[#111] border border-[#F27D26] shadow-[0_0_15px_rgba(242,125,38,0.1)]' : 'bg-[#111] border border-[#222]'}`}>
              {product.id === 'pro' && (
                <div className="absolute top-0 right-0 bg-[#F27D26] text-black text-[10px] uppercase font-bold px-3 py-1 rounded-bl-sm">Popular</div>
              )}
              <h3 className="text-xl font-bold text-white">{product.name}</h3>
              <p className="mt-2 text-sm text-[#888] h-10">{product.description.split('.')[0]}.</p>
              
              <div className="my-6">
                <span className="text-4xl font-mono text-white">{formatCurrency(product.price)}</span>
                <span className="text-[#888] text-[10px] uppercase font-bold ml-2">/{product.billing_type === 'monthly' ? 'mo' : 'flat'}</span>
                <p className="text-[10px] text-[#555] uppercase mt-2">+ applicable GST</p>
              </div>

              <Link to={['starter', 'pro'].includes(product.id) ? `/checkout/${product.id}` : `/quote?product=${product.id}`} className="mt-auto block mb-8">
                <Button variant={product.id === 'pro' ? 'default' : 'outline'} className="w-full">
                  {['starter', 'pro'].includes(product.id) ? 'Choose Plan' : 'Request Quote'}
                </Button>
              </Link>

              <div className="space-y-4 border-t border-[#222] pt-6">
                <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Features included</h4>
                <ul className="space-y-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-4 w-4 text-[#F27D26] flex-shrink-0 mr-3 mt-0.5" />
                      <span className="text-sm text-[#e5e5e5]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {addons.length > 0 && (
          <div className="mt-24 max-w-4xl mx-auto">
            <h2 className="font-serif text-2xl tracking-tight text-white mb-8 text-center border-b border-[#222] pb-4">Optional Add-ons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addons.map((addon) => (
                <div key={addon.id} className="bg-[#0a0a0a] rounded-lg border border-[#222] p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">{addon.name}</h3>
                    <p className="text-sm text-[#888] mt-2">{addon.description}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#222] pt-4">
                    <div className="flex items-baseline">
                      <span className="text-2xl font-mono text-white">{formatCurrency(addon.price)}</span>
                      <span className="text-[10px] uppercase font-bold text-[#888] ml-2">/{addon.billing_type === 'per-session' ? 'session' : 'flat'}</span>
                    </div>
                    <Link to={`/contact?product=${addon.id}`}>
                      <Button variant="outline" size="sm">Add on</Button>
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
