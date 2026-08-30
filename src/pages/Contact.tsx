import { useState, useEffect, FormEvent } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, MapPin, Mail, Phone, Clock, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router";

export default function Contact() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [productInterest, setProductInterest] = useState("General Inquiry");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const interest = params.get("interest") || params.get("product") || params.get("topic");
    if (interest) {
      setProductInterest(interest);
    }
  }, [location.search]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || "",
      company: (formData.get("company") as string) || "",
      product_interest: (formData.get("product_interest") as string) || "General Inquiry",
      message: formData.get("message") as string,
      status: "New",
      source: "Contact Form",
      created_at: serverTimestamp(),
    };

    try {
      // 1. Store lead in Firebase Firestore
      await addDoc(collection(db, "leads"), data);

      // 2. Optional: Write to 'mail' collection (Firebase Trigger Email extension standard)
      try {
        await addDoc(collection(db, "mail"), {
          to: "trusthashsolution@gmail.com",
          replyTo: data.email,
          message: {
            subject: `New Lead: ${data.name} - ${data.product_interest || 'Inquiry'}`,
            text: `New contact form submission:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nCompany: ${data.company || 'N/A'}\nProduct: ${data.product_interest || 'General Inquiry'}\n\nMessage:\n${data.message}`,
          }
        });
      } catch (mailExtensionErr) {
        // Mail collection write is non-blocking if extension is not configured
      }

      // 3. Trigger backend email dispatch via /api/contact endpoint
      try {
        await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            company: data.company,
            product_interest: data.product_interest,
            message: data.message,
          }),
        });
      } catch (apiErr) {
        console.warn("Server email notification attempt:", apiErr);
      }

      setSuccess(true);
    } catch (error: any) {
      console.error("Error submitting contact form", error);
      setError(error.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: "How long does a custom DApp development take?",
      a: "The timeline depends on the complexity of the project. A basic protocol might take 4-6 weeks, while a complex DeFi platform or DAO can take 3-6 months including rigorous security auditing."
    },
    {
      q: "Do you audit your smart contracts?",
      a: "Yes, security is our primary focus. We conduct thorough internal audits and partner with top-tier external auditing firms for mainnet deployments to ensure your contracts are secure."
    },
    {
      q: "What blockchain networks do you support?",
      a: "We are EVM specialists supporting Ethereum, Polygon, Base, Arbitrum, and Optimism. We also develop for Solana and can advise on other L1/L2 solutions based on your specific requirements."
    },
    {
      q: "Can you integrate Web3 features into my existing Web2 application?",
      a: "Absolutely. We excel at hybrid architectures. We can integrate wallet connections, token-gated content, or NFT issuance directly into your existing infrastructure via secure APIs."
    }
  ];

  return (
    <div className="pt-12 pb-12 bg-[#0A0B0E] min-h-[calc(100vh-80px)]">
      <Helmet>
        <title>Contact Us | TrustHash Solutions</title>
        <meta name="description" content="Get in touch with TrustHash Solutions for enterprise Web3 consulting, DAO governance, custom DApp development, and smart contract solutions." />
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Contact Header */}
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-sm sm:text-lg text-[#888]">Have questions about our products or services? Reach out and we'll get back to you within 24 hours.</p>
        </div>

        {/* Contact Form & Info */}
        <div className="max-w-4xl mx-auto bg-[#12141A] border border-[#22252D] rounded-3xl shadow-sm overflow-hidden mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5">
            {/* Sidebar Info */}
            <div className="bg-[#0A0B0E] text-white p-8 md:col-span-2 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#22252D]">
              <div>
                <h3 className="text-2xl font-serif mb-6">Get in touch</h3>
                <p className="text-[#888] text-sm mb-10 leading-relaxed">
                  Whether you're looking for consulting, custom development, or exploring our DApp launchers, our team is ready to architect your success.
                </p>
                
                <div className="space-y-8 text-sm">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#3B82F6] mt-0.5 flex-shrink-0" />
                    <span className="text-[#e5e5e5] leading-relaxed">TrustHash Solutions<br />Salem, Tamil Nadu<br />India</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                    <a href="mailto:trusthashsolution@gmail.com" className="text-[#e5e5e5] hover:text-[#3B82F6] transition-colors">trusthashsolution@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                    <a href="tel:+919361350585" className="text-[#e5e5e5] hover:text-[#3B82F6] transition-colors">+91 93613 50585</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                    <span className="text-[#e5e5e5]">Mon-Fri: 9:00 AM - 6:00 PM (IST)</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Form Area */}
            <div className="p-8 md:col-span-3">
              {success ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 bg-[#3B82F6]/10 text-[#3B82F6] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Message Sent Successfully</h2>
                  <p className="text-[#888] mb-8 max-w-xs mx-auto">Thank you for reaching out. A TrustHash representative will contact you shortly.</p>
                  <Button onClick={() => setSuccess(false)} variant="outline" className="border-[#22252D] text-white">Send Another Message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && <div className="p-4 text-red-500 bg-red-500/10 rounded-xl text-sm font-medium border border-red-500/20">{error}</div>}
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs uppercase font-semibold text-[#888]">Name *</label>
                      <input required id="name" name="name" type="text" className="w-full h-12 rounded-xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors bg-[#0A0B0E] text-white px-4 text-sm placeholder:text-[#555] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs uppercase font-semibold text-[#888]">Email *</label>
                      <input required id="email" name="email" type="email" className="w-full h-12 rounded-xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors bg-[#0A0B0E] text-white px-4 text-sm placeholder:text-[#555] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]" placeholder="john@example.com" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs uppercase font-semibold text-[#888]">Phone</label>
                      <input id="phone" name="phone" type="tel" className="w-full h-12 rounded-xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors bg-[#0A0B0E] text-white px-4 text-sm placeholder:text-[#555] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]" placeholder="+91 98765 43210" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-xs uppercase font-semibold text-[#888]">Company</label>
                      <input id="company" name="company" type="text" className="w-full h-12 rounded-xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors bg-[#0A0B0E] text-white px-4 text-sm placeholder:text-[#555] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]" placeholder="Acme Inc." />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="product_interest" className="text-xs uppercase font-semibold text-[#888]">Product Interest</label>
                    <select id="product_interest" name="product_interest" value={productInterest} onChange={e => setProductInterest(e.target.value)} className="w-full h-12 rounded-xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors bg-[#0A0B0E] text-white px-4 text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]">
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="dapp-launcher-starter">DApp Launcher Starter</option>
                      <option value="dapp-launcher-pro">DApp Launcher Pro</option>
                      <option value="dapp-development">DApp Development Service</option>
                      <option value="dapp-launcher-enterprise">DApp Launcher Enterprise</option>
                      <option value="dao-governance">DAO Governance Portal</option>
                      <option value="blockchain-consultancy">Blockchain Consulting</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs uppercase font-semibold text-[#888]">Message *</label>
                    <textarea required id="message" name="message" rows={5} className="w-full p-4 rounded-xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors bg-[#0A0B0E] text-white text-sm placeholder:text-[#555] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] resize-none" placeholder="Tell us about your project or requirements..."></textarea>
                  </div>
                  
                  <Button type="submit" variant="default" className="w-full h-12 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl" disabled={loading}>
                    {loading ? "Sending Message..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl tracking-tight text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-[#888]">Find quick answers to common queries about our services.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[#12141A] border border-[#22252D] rounded-2xl overflow-hidden transition-all duration-200">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className={`font-semibold transition-colors ${openFaq === index ? 'text-[#3B82F6]' : 'text-white'}`}>{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#888] flex-shrink-0" />
                  )}
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="p-6 pt-0 text-[#888] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
