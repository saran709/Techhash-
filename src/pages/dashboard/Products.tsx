import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Package } from "lucide-react";

export default function DashboardProducts() {
  const [orders, setOrders] = useState<any[]>([]);
  const [productsCache, setProductsCache] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    if (!auth.currentUser) return;
    try {
      const q = query(collection(db, "orders"), where("user_id", "==", auth.currentUser.uid));
      const snap = await getDocs(q);
      const fetchedOrders = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setOrders(fetchedOrders);
      
      const pCache: Record<string, any> = {};
      for (const order of fetchedOrders) {
        if (!pCache[order.product_id]) {
          const pSnap = await getDoc(doc(db, "products", order.product_id));
          if (pSnap.exists()) {
            pCache[order.product_id] = pSnap.data();
          }
        }
      }
      setProductsCache(pCache);
    } catch (err: any) {
      setError(err.message || "Error fetching orders.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async (orderId: string, razorpaySubId?: string) => {
    if (!razorpaySubId) {
      setError("This is a one-time order or it does not have a linked subscription.");
      return;
    }
    
    if (!confirm("Are you sure you want to cancel this subscription? This action cannot be undone.")) return;
    
    setCancellingId(orderId);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/payment/cancel-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscriptionId: razorpaySubId })
      });
      
      if (!res.ok) {
         const data = await res.json();
         throw new Error(data.error || "Failed to cancel subscription");
      }
      
      setSuccess("Subscription cancelled successfully.");
      setTimeout(() => setSuccess(""), 5000);
      fetchOrders(); // Refresh
    } catch (err: any) {
       console.error("Cancellation error:", err);
       setError(err.message);
    } finally {
       setCancellingId(null);
    }
  };

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading products...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-2xl tracking-tight text-white">My Products</h2>
        <Button asChild variant="outline" size="sm">
          <Link to="/products">Browse More</Link>
        </Button>
      </div>
      
      {error && <div className="p-4 text-red-500 bg-red-500/10 rounded-2xl text-sm">{error}</div>}
      {success && <div className="p-4 text-green-500 bg-green-900/20 border border-green-500/50 rounded-2xl text-sm">{success}</div>}

      {orders.length === 0 ? (
        <div className="bg-[#12141A] p-12 text-center rounded-2xl border border-[#22252D]">
          <Package className="w-8 h-8 text-[#333] mx-auto mb-4" />
          <h3 className="text-white font-bold mb-2">No Active Subscriptions</h3>
          <p className="text-[#888] text-sm mb-6">You haven't purchased any TrustHash products yet.</p>
          <Button asChild>
            <Link to="/products">Explore Products</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map(order => {
            const product = productsCache[order.product_id];
            const isSubscription = order.type === 'subscription';
            const isActive = order.status === 'active' || order.status === 'paid';
            return (
              <div key={order.id} className="bg-[#12141A] rounded-2xl border border-[#22252D] p-6 flex flex-col md:flex-row justify-between md:items-center gap-6">
                <div>
                  <h3 className="text-lg font-bold text-white">{product ? product.name : order.product_id}</h3>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs uppercase font-semibold text-[#888] tracking-widest">
                    <span>Order: #{order.id.slice(0, 8).toUpperCase()}</span>
                    <span>•</span>
                    <span>Started: {order.start_date ? formatDate(order.start_date.toDate()) : 'N/A'}</span>
                    {order.renewal_date && isActive && (
                      <>
                        <span>•</span>
                        <span>Renews: {formatDate(order.renewal_date.toDate())}</span>
                      </>
                    )}
                    {order.cancelled_at && (
                      <>
                        <span>•</span>
                        <span className="text-red-400">Cancelled: {formatDate(order.cancelled_at.toDate())}</span>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-mono text-white font-bold">{formatCurrency(order.amount || 0)}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border ${isActive ? 'border-[#3B82F6]/50 text-[#3B82F6]' : 'border-neutral-500/50 text-neutral-400'}`}>
                      {order.status}
                    </span>
                  </div>
                  
                  {isSubscription && isActive && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleCancelSubscription(order.id, order.razorpay_subscription_id)}
                      disabled={cancellingId === order.id}
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-400"
                    >
                      {cancellingId === order.id ? 'Cancelling...' : 'Cancel'}
                    </Button>
                  )}
                  {(!isSubscription || !isActive) && (
                     <Button variant="outline" size="sm" asChild>
                       <Link to={`/products/${order.product_id}`}>View Plan</Link>
                     </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
