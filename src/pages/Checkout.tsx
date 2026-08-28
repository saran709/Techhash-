import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Checkout() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form State
  const [isBusiness, setIsBusiness] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [gstin, setGstin] = useState("");

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login?redirect=/checkout/" + productId);
      return;
    }
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", productId || "");
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setProduct({ id: snap.id, ...snap.data() });
        } else {
          navigate("/products");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId, navigate]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setErrorMsg("");

    try {
      const res = await loadRazorpayScript();
      if (!res) {
        throw new Error("Razorpay SDK failed to load. Are you online?");
      }

      // Call our secure backend to create an order or subscription
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          userId: auth.currentUser?.uid,
          isBusiness,
          companyName,
          gstin,
          planType: product.billing_type // e.g. 'monthly' or 'one-time'
        }),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        throw new Error(orderData.error || "Failed to initiate secure checkout");
      }

      // Initialize Razorpay
      const options = {
        key: (import.meta as any).env.VITE_RAZORPAY_KEY_ID || "", 
        amount: orderData.amount, // in paise
        currency: orderData.currency,
        name: "TrustHash Solutions",
        description: product.name,
        order_id: orderData.type === 'order' ? orderData.id : undefined,
        subscription_id: orderData.type === 'subscription' ? orderData.id : undefined,
        handler: async function (response: any) {
          // Send verification request to backend (Frontend verification, Webhook handles actual fulfillment)
          try {
            const verifyRes = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                razorpay_subscription_id: response.razorpay_subscription_id
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.status === "success") {
              navigate("/dashboard?success=true");
            } else {
              setErrorMsg(verifyData.error || "Payment verification failed. If your account was debited, please contact support.");
              setProcessing(false);
            }
          } catch (err) {
            setErrorMsg("Payment verification error. Check your dashboard for status.");
            setProcessing(false);
          }
        },
        prefill: {
          name: auth.currentUser?.displayName || "",
          email: auth.currentUser?.email || "",
        },
        theme: {
          color: "#F27D26",
        },
      };

      const paymentObject = new (window as any).Razorpay(options);
      
      paymentObject.on('payment.failed', function (response: any){
         console.error(response.error);
         setErrorMsg(`Payment failed: ${response.error.description}`);
         setProcessing(false);
      });
      
      paymentObject.open();

    } catch (error: any) {
      console.error("Payment failed", error);
      setErrorMsg(error.message || "Payment processing failed. Please try again.");
      setProcessing(false);
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center">Loading secure checkout...</div>;
  if (!product) return <div className="flex h-screen items-center justify-center">Product not found.</div>;

  const basePrice = product.price;
  const gstAmount = basePrice * 0.18; // 18% GST standard
  const totalAmount = basePrice + gstAmount;

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#0A0B0E] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl text-white mb-8">Secure Checkout</h1>
        
        {errorMsg && (
          <div className="bg-red-900/20 border border-red-500/50 p-4 mb-8 rounded-xl">
            <p className="text-red-400 text-sm">{errorMsg}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Checkout Form */}
          <div className="bg-[#12141A] p-6 rounded-2xl border border-[#22252D]">
            <h2 className="text-xl font-bold mb-6 text-white">Billing Details</h2>
            <form id="checkout-form" onSubmit={handlePayment} className="space-y-6">
              
              <div className="flex items-center">
                <input 
                  id="business-buyer" 
                  type="checkbox" 
                  checked={isBusiness}
                  onChange={(e) => setIsBusiness(e.target.checked)}
                  className="h-4 w-4 text-[#F27D26] focus:ring-[#F27D26] border-[#22252D] bg-[#0A0B0E] rounded" 
                />
                <label htmlFor="business-buyer" className="ml-3 block text-xs font-bold uppercase tracking-widest text-[#888]">
                  Registered business (GSTIN)
                </label>
              </div>

              {isBusiness && (
                <div className="space-y-4 p-4 bg-[#0A0B0E] rounded-xl border border-[#22252D]">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#888]">Company Name</label>
                    <input type="text" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#12141A] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#888]">GSTIN</label>
                    <input type="text" required value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="22AAAAA0000A1Z5" className="mt-1 w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#12141A] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26] uppercase placeholder:text-[#555]" />
                  </div>
                </div>
              )}

              <div className="border-t border-[#22252D] pt-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Payment Method</h3>
                <div className="bg-[#0A0B0E] border border-[#22252D] p-4 rounded-xl text-sm text-[#e5e5e5]">
                  <p className="font-bold mb-1 uppercase tracking-wider text-xs flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
                    </svg>
                    Razorpay Secure
                  </p>
                  <p className="text-xs text-[#888]">Payments are encrypted and processed securely by Razorpay. Cards, UPI, Netbanking, and Wallets are supported.</p>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-[#12141A] p-6 rounded-2xl border border-[#22252D] sticky top-24">
              <h2 className="text-xl font-bold mb-6 text-white">Order Summary</h2>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-white">{product.name}</h3>
                  <p className="text-xs uppercase font-semibold text-[#888] mt-1">{product.billing_type === 'monthly' ? 'Monthly Subscription' : 'One-time payment'}</p>
                </div>
                <p className="font-mono text-white text-lg tracking-tight">{formatCurrency(basePrice)}</p>
              </div>

              <div className="border-t border-[#22252D] py-4 space-y-3 text-sm">
                <div className="flex justify-between text-[#888]">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatCurrency(basePrice)}</span>
                </div>
                <div className="flex justify-between text-[#888]">
                  <span>IGST (18%)</span>
                  <span className="font-mono">{formatCurrency(gstAmount)}</span>
                </div>
              </div>

              <div className="border-t border-[#22252D] pt-4 flex justify-between items-center mb-6">
                <span className="font-bold text-sm uppercase tracking-widest text-white">Total</span>
                <span className="font-mono font-bold text-2xl text-white tracking-tight">{formatCurrency(totalAmount)}</span>
              </div>

              <Button form="checkout-form" type="submit" variant="default" className="w-full" size="lg" disabled={processing}>
                {processing ? "Processing Securely..." : "Proceed to Payment"}
              </Button>

              <p className="text-xs uppercase text-center text-[#555] mt-4 font-bold tracking-wider leading-relaxed">
                By completing this purchase, you agree to our Terms of Service and Privacy Policy. Payments are securely processed via Razorpay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
