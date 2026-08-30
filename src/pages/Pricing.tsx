import { useEffect, useState } from "react";
import { Link } from "react-router";
import { CheckCircle2, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function Pricing() {
  const [activePlanIds, setActivePlanIds] = useState<string[]>([]);

  useEffect(() => {
    if (!auth.currentUser) return;
    const fetchUserActivePlans = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          where("user_id", "==", auth.currentUser?.uid),
          where("status", "in", ["active", "paid"])
        );
        const snap = await getDocs(q);
        const activeIds = snap.docs.map(d => d.data().product_id);
        setActivePlanIds(activeIds);
      } catch (e) {
        console.error("Error fetching user active plans", e);
      }
    };
    fetchUserActivePlans();
  }, []);

  const plans = [
    {
      id: "dapp-launcher-starter",
      name: "Starter",
      description: "Everything you need to launch your first DApp quickly.",
      price: "₹2,500",
      period: "/month",
      popular: false,
      features: [
        "No-Code DApp Builder",
        "Pre-audited Templates",
        "Basic Smart Contracts",
        "Ethereum / Base Support",
        "Community Support"
      ]
    },
    {
      id: "dapp-launcher-pro",
      name: "Pro",
      description: "Advanced tools for scaling your Web3 business.",
      price: "₹40,000",
      period: "/year",
      popular: true,
      features: [
        "Full Custom Smart Contracts",
        "NFT / DeFi Modules",
        "Real-time Analytics & Insights",
        "Multi-Wallet Integration",
        "24/7 Priority Support"
      ]
    },
    {
      id: "dapp-launcher-enterprise",
      name: "Enterprise",
      description: "Custom infrastructure for industry leaders.",
      price: "Custom",
      period: "",
      popular: false,
      features: [
        "Multi-chain Support",
        "Advanced Features & Training",
        "Dedicated Account Manager",
        "End-to-End Security Audits",
        "Ongoing Maintenance & SLA"
      ]
    }
  ];

  const services = [
    {
      id: "blockchain-consultancy",
      name: "Blockchain Consulting",
      desc: "Strategic guidance, tokenomics design, and architecture planning.",
      price: "Custom Engagement"
    },
    {
      id: "dao-governance",
      name: "DAO & Token Staking Portal",
      desc: "Complete governance portal to build trust and community participation.",
      price: "From ₹2,50,000"
    },
    {
      id: "dapp-development",
      name: "Custom DApp Development",
      desc: "End-to-end bespoke Web3 engineering tailored to your needs.",
      price: "From ₹7.5L"
    }
  ];

  return (
    <div className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#0A0B0E] min-h-screen">
      <Helmet>
        <title>Pricing | TrustHash Solutions</title>
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-6xl mb-6">Transparent Pricing</h1>
          <p className="text-base sm:text-xl text-[#888]">Enterprise-grade Web3 infrastructure. Choose the right plan for your scale.</p>
        </div>
        
        {/* SaaS Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const isSubscribed = activePlanIds.includes(plan.id);
            return (
              <div key={plan.id} className={`flex flex-col rounded-3xl p-8 relative transition-all duration-300 ${isSubscribed ? 'bg-[#12141A] border-2 border-green-500/80 shadow-[0_0_30px_-5px_rgba(34,197,94,0.2)]' : plan.popular ? 'bg-[#12141A] border border-[#3B82F6]/50 shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)] transform md:-translate-y-4' : 'bg-[#12141A] border border-[#22252D] hover:border-[#3B82F6]/30 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.05)]'}`}>
                {isSubscribed ? (
                  <>
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-green-500/0 via-green-500 to-green-500/0" />
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide shadow-[0_0_10px_0_rgba(34,197,94,0.5)] flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Active Plan
                    </div>
                  </>
                ) : plan.popular ? (
                  <>
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#3B82F6]/0 via-[#3B82F6] to-[#3B82F6]/0" />
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3B82F6] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide shadow-[0_0_10px_0_rgba(59,130,246,0.5)]">
                      Most Popular
                    </div>
                  </>
                ) : null}
                
                <h3 className="text-2xl font-serif text-white">{plan.name}</h3>
                <p className="mt-4 text-[#888] text-sm leading-relaxed min-h-[40px]">{plan.description}</p>
                
                <div className="my-8 pb-8 border-b border-[#22252D]">
                  <div className="flex items-baseline gap-x-1">
                    <span className="text-4xl font-serif text-white tracking-tight">{plan.price}</span>
                    <span className="text-sm font-semibold text-[#888]">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="mb-10 space-y-4 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mr-3 mt-0.5 ${isSubscribed ? 'text-green-500' : 'text-[#3B82F6]'}`} />
                      <span className="text-sm text-[#e0e0e0] leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto">
                  {isSubscribed ? (
                    <Link to="/dashboard/products" className="block">
                      <Button variant="default" className="w-full h-12 rounded-xl text-base bg-green-600 hover:bg-green-700 text-white font-semibold shadow-[0_0_15px_-3px_rgba(34,197,94,0.4)]">
                        Manage Active Plan
                      </Button>
                    </Link>
                  ) : (
                    <Link to={plan.price === 'Custom' ? `/contact?interest=${plan.id}` : `/checkout/${plan.id}`} className="block">
                      <Button variant={plan.popular ? "default" : "outline"} className={`w-full h-12 rounded-xl text-base ${plan.popular ? 'bg-[#3B82F6] hover:bg-[#2563EB] text-white' : 'border-[#22252D] hover:bg-[#22252D] text-white'}`}>
                        {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Specialized Services */}
        <div className="mt-32 max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl tracking-tight text-white mb-4">Specialized Services</h2>
            <p className="text-[#888]">Bespoke engineering and consulting for complex requirements.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="bg-[#12141A] rounded-3xl border border-[#22252D] p-8 flex flex-col hover:border-[#3B82F6]/50 transition-all group">
                <h3 className="text-xl font-serif text-white mb-3 group-hover:text-[#3B82F6] transition-colors">{service.name}</h3>
                <p className="text-sm text-[#888] leading-relaxed flex-1 mb-8">{service.desc}</p>
                <div className="pt-6 border-t border-[#22252D] flex items-center justify-between">
                  <span className="text-lg font-serif text-white">{service.price}</span>
                  <Link to={`/products/${service.id}`} className="w-8 h-8 rounded-full bg-[#0A0B0E] border border-[#22252D] flex items-center justify-center text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}
