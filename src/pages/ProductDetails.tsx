import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", productId || "");
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setProduct({ id: snap.id, ...snap.data() });
        }
      } catch (error) {
        console.error("Error fetching product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) return <div className="flex h-screen items-center justify-center text-[#888]">Loading product...</div>;
  if (!product) return <div className="flex h-screen items-center justify-center text-[#888]">Product not found.</div>;

  return (
    <div className="bg-[#0A0B0E] min-h-[calc(100vh-80px)] py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/products" className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] hover:underline">
            &larr; Back to Products
          </Link>
        </div>

        <div className="bg-[#12141A] rounded-2xl border border-[#22252D] p-8 md:p-12">
          <div className="flex justify-between items-start flex-col md:flex-row gap-8 mb-12">
            <div className="flex-1">
              {product.tier && (
                <span className="inline-block px-3 py-1 bg-[#1a1410] border border-[#3B82F6]/30 text-[#3B82F6] text-xs uppercase font-semibold tracking-widest rounded-xl mb-4">
                  {product.tier === 'addon' ? 'Add-on / Service' : `${product.tier} Tier`}
                </span>
              )}
              <h1 className="font-serif text-4xl tracking-tight text-white mb-4">{product.name}</h1>
              <p className="text-[#888] text-lg leading-relaxed">{product.description}</p>
            </div>
            
            <div className="bg-[#0A0B0E] p-6 rounded-2xl border border-[#22252D] min-w-[280px]">
              <div className="flex items-baseline gap-x-2 mb-2">
                <span className="text-4xl font-mono tracking-tight text-white">{formatCurrency(product.price)}</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#555] mb-6">
                {product.billing_type === "monthly" ? 'Billed Monthly' : 'One-time Payment'}
              </p>
              
              <Link to={`/checkout/${product.id}`} className="block w-full">
                <Button className="w-full" size="lg">
                  Purchase Now
                </Button>
              </Link>
              <p className="text-center text-[#555] text-xs uppercase tracking-widest font-bold mt-4">Secure checkout via Stripe/Razorpay</p>
            </div>
          </div>

          <div className="border-t border-[#22252D] pt-12">
            <h2 className="text-xl font-bold text-white mb-6">Included Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features?.map((feature: string, i: number) => (
                <div key={i} className="flex items-start">
                  <svg className="h-5 w-5 flex-shrink-0 text-[#3B82F6] mr-3 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#e5e5e5] text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
