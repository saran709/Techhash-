import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Zap, Layers, Shield, Globe, Coins, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

export default function Products() {
  const products = [
    {
      id: "blockchain-consultancy",
      name: "Blockchain Consulting",
      tier: "service",
      price: "Custom",
      currency: "INR",
      billing_type: "per-session",
      description: "Expert guidance to help your business adopt, integrate and scale with blockchain technology.",
      features: [
        "Technology Selection",
        "Architecture Design",
        "Tokenomics & Strategy",
        "Cost Estimation",
        "Roadmap Planning"
      ],
      icon: Globe
    },
    {
      id: "dao-governance",
      name: "DAO Governance & Token Staking Portal",
      tier: "product",
      price: "₹2,50,000",
      currency: "INR",
      billing_type: "one-time",
      description: "A complete DAO governance and token staking portal to build trust and grow your decentralized ecosystem.",
      features: [
        "Community Governance",
        "Voting Portal",
        "Token Staking",
        "Reward Management",
        "Wallet Integration"
      ],
      icon: Coins
    },
    {
      id: "dapp-launcher-starter",
      name: "DApp Launcher Starter",
      tier: "product",
      price: "₹2,500",
      currency: "INR",
      billing_type: "monthly",
      description: "Launch your own DApp quickly and easily. No coding. No complexity. Everything you need to go live.",
      features: [
        "No-Code DApp Builder",
        "Template Deployment",
        "Basic Smart Contracts",
        "Management Dashboard",
        "Ethereum / Base Support"
      ],
      icon: Zap
    },
    {
      id: "dapp-launcher-pro",
      name: "DApp Launcher Pro",
      tier: "product",
      price: "₹40,000",
      currency: "INR",
      billing_type: "annual",
      popular: true,
      description: "Custom-built DApps with powerful features, real-time analytics and expert support to scale your business.",
      features: [
        "Full Custom Smart Contracts",
        "NFT / DeFi Modules",
        "Analytics & Insights",
        "24/7 Expert Support",
        "Multi-Wallet Integration"
      ],
      icon: Layers
    },
    {
      id: "dapp-launcher-enterprise",
      name: "DApp Launcher Enterprise",
      tier: "enterprise",
      price: "Custom Pricing",
      currency: "INR",
      billing_type: "custom",
      description: "Fully customized DApps with advanced features, multi-chain support and dedicated account management.",
      features: [
        "Multi-chain support",
        "Advanced features & training",
        "Dedicated account manager",
        "End-to-end security",
        "Ongoing maintenance"
      ],
      icon: Shield
    },
    {
      id: "dapp-development",
      name: "Custom DApp Development",
      tier: "service",
      price: "From ₹7.5L",
      currency: "INR",
      billing_type: "custom",
      description: "From idea to deployment, we deliver end-to-end DApp solutions tailored to your business needs.",
      features: [
        "Custom DApp Development",
        "Smart Contract Development",
        "Web3 Integration",
        "Multi-Chain Solutions",
        "UI/UX Design",
        "Support & Maintenance"
      ],
      icon: Code
    }
  ];

  return (
    <div className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#0A0B0E] min-h-screen">
      <Helmet>
        <title>Our Products | TrustHash Solutions</title>
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#3B82F6] opacity-10 blur-[100px] rounded-full pointer-events-none" />
          <h1 className="relative font-serif text-4xl tracking-tight text-white sm:text-6xl mb-6">Our Products & Services</h1>
          <p className="relative text-base sm:text-xl text-[#888]">Comprehensive Web3 and AI solutions tailored to your scale.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className={`group flex flex-col rounded-3xl p-8 relative transition-all duration-300 ${product.popular ? 'bg-[#12141A] border border-[#3B82F6]/50 shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)] transform md:-translate-y-2' : 'bg-[#12141A] border border-[#22252D] hover:border-[#3B82F6]/30 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.05)]'}`}>
              {product.popular && (
                <>
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#3B82F6]/0 via-[#3B82F6] to-[#3B82F6]/0" />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3B82F6] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide shadow-[0_0_10px_0_rgba(59,130,246,0.5)]">
                    Most Popular
                  </div>
                </>
              )}
              
              <div className="w-12 h-12 bg-[#0A0B0E] border border-[#22252D] rounded-xl flex items-center justify-center text-[#3B82F6] mb-6 group-hover:scale-110 transition-transform">
                <product.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-serif text-white">{product.name}</h3>
              <p className="mt-4 text-[#888] text-sm leading-relaxed flex-1">{product.description}</p>
              
              <div className="my-8 pb-8 border-b border-[#22252D]">
                <div className="flex items-baseline gap-x-2">
                  <span className="text-3xl font-serif text-white tracking-tight">{product.price}</span>
                  {product.billing_type !== 'custom' && product.billing_type !== 'one-time' && (
                    <span className="text-sm font-semibold text-[#888]">/{product.billing_type === 'monthly' ? 'mo' : product.billing_type}</span>
                  )}
                </div>
              </div>
              
              <ul className="mb-10 space-y-4">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-[#3B82F6] mr-3 mt-0.5" />
                    <span className="text-sm text-[#e0e0e0] leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto">
                <Link to={`/products/${product.id}`} className="block">
                  <Button variant={product.popular ? "default" : "outline"} className={`w-full h-12 rounded-xl text-base ${product.popular ? 'bg-[#3B82F6] hover:bg-[#2563EB] text-white' : 'border-[#22252D] hover:bg-[#22252D] text-white'}`}>
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
