import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [productInterest, setProductInterest] = useState("General Inquiry");

  useEffect(() => {
    const product = searchParams.get("product");
    const type = searchParams.get("type");
    
    if (type === 'consulting') {
      setProductInterest("Blockchain Consulting");
    } else if (product === 'starter') {
      setProductInterest("DAppLaunchr Starter");
    } else if (product === 'pro') {
      setProductInterest("DAppLaunchr Pro");
    } else if (product === 'enterprise') {
      setProductInterest("DAppLaunchr Enterprise");
    } else if (product === 'dev-service') {
      setProductInterest("DApp Development Service");
    } else if (product === 'dao') {
      setProductInterest("DAO Governance Portal");
    } else if (product === 'consulting') {
      setProductInterest("Blockchain Consulting");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      product_interest: formData.get("product_interest"),
      message: formData.get("message"),
      status: "New",
      source: "Contact Form",
      created_at: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, "leads"), data);
      setSuccess(true);
    } catch (error: any) {
      console.error("Error submitting contact form", error);
      setError(error.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="py-24 bg-[#0A0B0E] min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="max-w-md w-full mx-auto text-center p-8 bg-[#12141A] rounded-3xl border border-[#22252D]">
          <div className="w-16 h-16 bg-[#3B82F6]/10 text-[#3B82F6] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Message Sent</h2>
          <p className="text-[#888] mb-6">Thank you for reaching out. A TrustHash representative will contact you shortly.</p>
          <Button onClick={() => setSuccess(false)} variant="outline" className="w-full">Send Another Message</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24 bg-[#0A0B0E] min-h-[calc(100vh-80px)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-sm sm:text-lg text-[#888]">Have questions about our products or services? Reach out and we'll get back to you.</p>
        </div>

        <div className="max-w-3xl mx-auto bg-[#12141A] border border-[#22252D] rounded-3xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="bg-[#0A0B0E] text-white p-8 md:col-span-2 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#22252D]">
              <div>
                <h3 className="text-xl font-bold mb-6">Get in touch</h3>
                <p className="text-[#888] text-sm mb-8">Fill out the form and our team will get back to you within 24 hours.</p>
                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-4">
                    <svg className="w-5 h-5 text-[#3B82F6] mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <span className="text-[#e5e5e5]">TrustHash Solutions<br />Salem, Tamil Nadu<br />India<br /><br />Phone: +91 93613 50585<br />Insta: @trusthash_solution</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <svg className="w-5 h-5 text-[#3B82F6]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span className="text-[#e5e5e5]">trusthashsolution@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-8 md:col-span-3">
              {error && <div className="mb-6 p-4 text-red-500 bg-red-500/10 rounded-2xl text-sm font-medium border border-red-500/20">{error}</div>}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs uppercase font-semibold text-[#888]">Name *</label>
                    <input required id="name" name="name" type="text" className="w-full flex h-10 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white px-3 py-2 text-sm placeholder:text-[#555] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs uppercase font-semibold text-[#888]">Email *</label>
                    <input required id="email" name="email" type="email" className="w-full flex h-10 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white px-3 py-2 text-sm placeholder:text-[#555] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs uppercase font-semibold text-[#888]">Phone</label>
                    <input id="phone" name="phone" type="tel" className="w-full flex h-10 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white px-3 py-2 text-sm placeholder:text-[#555] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-xs uppercase font-semibold text-[#888]">Company</label>
                    <input id="company" name="company" type="text" className="w-full flex h-10 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white px-3 py-2 text-sm placeholder:text-[#555] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" placeholder="Acme Inc." />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="product_interest" className="text-xs uppercase font-semibold text-[#888]">Product Interest</label>
                  <select id="product_interest" name="product_interest" value={productInterest} onChange={e => setProductInterest(e.target.value)} className="w-full flex h-10 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#3B82F6]">
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="DAppLaunchr Starter">DAppLaunchr Starter</option>
                    <option value="DAppLaunchr Pro">DAppLaunchr Pro</option>
                    <option value="DApp Development Service">DApp Development Service</option>
                    <option value="DAppLaunchr Enterprise">DAppLaunchr Enterprise</option>
                    <option value="DAO Governance Portal">DAO Governance Portal</option>
                    <option value="Blockchain Consulting">Blockchain Consulting</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs uppercase font-semibold text-[#888]">Message *</label>
                  <textarea required id="message" name="message" rows={4} className="w-full flex rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white px-3 py-2 text-sm placeholder:text-[#555] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" placeholder="How can we help you?"></textarea>
                </div>

                <Button type="submit" variant="default" className="w-full" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
