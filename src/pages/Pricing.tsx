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
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0A0B0E]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#12141A] border border-[#22252D] flex items-center justify-center animate-pulse">
            <span className="text-white font-bold font-serif">TH</span>
          </div>
          <div className="h-1 w-24 bg-[#12141A] rounded-full overflow-hidden">
             <div className="h-full bg-[#3B82F6] w-1/2 animate-[spin_2s_linear_infinite]" style={{ transformOrigin: 'left' }}></div>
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
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-6xl mb-6">Transparent Pricing</h1>
          <p className="text-base sm:text-xl text-[#888]">Enterprise grade technology services. Choose the right plan for your team's needs.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {mainProducts.map((product) => (
            <div key={product.id} className={`flex flex-col rounded-3xl p-8 relative ${product.id === 'pro' ? 'bg-[#12141A] border border-[#3B82F6]/30 shadow-[0_0_30px_-5px_rgba(59,130,246,0.1)] transform md:-translate-y-4' : 'bg-[#12141A] border border-[#22252D]'}`}>
              {product.id === 'pro' && (
                <>
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#3B82F6]/0 via-[#3B82F6] to-[#3B82F6]/0" />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3B82F6] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                    Popular
                  </div>
                </>
              )}
              <h3 className="text-2xl font-serif text-white">{product.name}</h3>
              <p className="mt-4 text-sm text-[#888] flex-1 leading-relaxed">{product.description.split('.')[0]}.</p>
              
              <div className="my-8">
                <span className="text-4xl font-serif text-white tracking-tight">{formatCurrency(product.price)}</span>
                <span className="text-[#888] text-sm ml-2">/{product.billing_type === 'monthly' ? 'mo' : 'flat'}</span>
                <p className="text-xs text-[#555] uppercase tracking-wide mt-3">+ applicable GST</p>
              </div>
              
              <div className="space-y-4 border-t border-[#22252D] pt-8 mb-8">
                <h4 className="text-xs font-semibold text-white uppercase tracking-widest">Features included</h4>
                <ul className="space-y-4">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-[#3B82F6] flex-shrink-0 mr-3" />
                      <span className="text-sm text-[#e0e0e0] leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-auto">
                <Link to={['starter', 'pro'].includes(product.id) ? `/checkout/${product.id}` : `/quote?product=${product.id}`} className="block">
                  <Button variant={product.id === 'pro' ? 'default' : 'outline'} className="w-full" size="lg">
                    {['starter', 'pro'].includes(product.id) ? 'Choose Plan' : 'Request Quote'}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {addons.length > 0 && (
          <div className="mt-32 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl tracking-tight text-white mb-4">Optional Add-ons</h2>
              <p className="text-[#888]">Extend your capabilities with these powerful upgrades.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addons.map((addon) => (
                <div key={addon.id} className="bg-[#12141A] rounded-2xl border border-[#22252D] p-8 flex flex-col justify-between hover:border-white/10 transition-colors">
                  <div>
                    <h3 className="text-xl font-serif text-white">{addon.name}</h3>
                    <p className="text-sm text-[#888] mt-3 leading-relaxed">{addon.description}</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-[#22252D] pt-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-serif text-white tracking-tight">{formatCurrency(addon.price)}</span>
                      <span className="text-sm text-[#888]">/{addon.billing_type === 'per-session' ? 'session' : 'flat'}</span>
                    </div>
                    <Button variant="outline" asChild>
                      <Link to={`/contact?product=${addon.id}`}>Add on</Link>
                    </Button>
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
