import { useParams, Link, Navigate } from "react-router";
import { ArrowRight, CheckCircle2, LayoutGrid, Zap, Shield, Globe, Coins, Code, ArrowLeft, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

const productsData: Record<string, any> = {
  "blockchain-consultancy": {
    name: "Blockchain Consulting",
    tagline: "Strategic guidance for a decentralized future.",
    description: "Our expert consulting services help you navigate the complex Web3 landscape. We analyze your business requirements, select the optimal blockchain technology, design tokenomics, and provide a clear roadmap for successful implementation.",
    price: "Custom Engagement",
    features: [
      "Technology Selection & Architecture",
      "Tokenomics & Mechanism Design",
      "Regulatory & Compliance Strategy",
      "Smart Contract Auditing Advisory",
      "Go-to-Market Strategy for Web3"
    ],
    benefits: [
      "Avoid costly technical debt by choosing the right tech stack from day one.",
      "Ensure your token economy is sustainable and aligned with business goals.",
      "Mitigate security risks with expert architectural review."
    ],
    icon: Globe,
    color: "from-[#3B82F6] to-[#8B5CF6]"
  },
  "dao-governance": {
    name: "DAO Governance & Token Staking Portal",
    tagline: "Empower your community. Decentralize your operations.",
    description: "Launch a fully-featured Decentralized Autonomous Organization (DAO) with our white-label governance and staking portal. Enable your token holders to vote on proposals, stake their assets for rewards, and actively participate in your ecosystem.",
    price: "₹2,50,000",
    features: [
      "Customizable Voting Dashboards",
      "Secure Token Staking Contracts",
      "Automated Reward Distribution",
      "Multi-Wallet Support (MetaMask, WalletConnect)",
      "Real-time Treasury Analytics"
    ],
    benefits: [
      "Increase community engagement and token utility.",
      "Reduce circulating supply through attractive staking mechanics.",
      "Decentralize decision-making securely and transparently."
    ],
    icon: Coins,
    color: "from-[#8B5CF6] to-[#EC4899]"
  },
  "dapp-launcher-starter": {
    name: "DApp Launcher Starter",
    tagline: "Your fastest route to Web3.",
    description: "The Starter package is designed for creators and businesses wanting to launch a basic DApp without the overhead of custom development. Select from pre-audited templates, customize your branding, and go live in minutes.",
    price: "₹2,500 / month",
    features: [
      "Access to 10+ Pre-audited Smart Contract Templates",
      "No-Code Customization Dashboard",
      "Basic Analytics (Users, Transactions)",
      "Standard Email Support",
      "Hosted on decentralized infrastructure (IPFS)"
    ],
    benefits: [
      "Launch 10x faster than traditional development.",
      "Zero technical knowledge required.",
      "Significantly lower upfront costs."
    ],
    icon: Zap,
    color: "from-[#10B981] to-[#3B82F6]"
  },
  "dapp-launcher-pro": {
    name: "DApp Launcher Pro",
    tagline: "Advanced features for scaling businesses.",
    description: "The Pro tier unlocks the full potential of our platform. It includes access to complex DeFi and NFT modules, allowing you to build sophisticated decentralized applications with real-time analytics and custom smart contract logic.",
    price: "₹40,000 / year",
    features: [
      "Advanced DeFi & NFT Modules",
      "Custom Smart Contract Logic Integration",
      "Real-time On-chain Analytics",
      "Priority 24/7 Expert Support",
      "Custom Domain & Whitelabeling"
    ],
    benefits: [
      "Build complex, feature-rich DApps that rival custom development.",
      "Gain deep insights into your users' on-chain behavior.",
      "Ensure high availability with premium support."
    ],
    icon: Layers,
    color: "from-[#F59E0B] to-[#EF4444]"
  },
  "dapp-launcher-enterprise": {
    name: "DApp Launcher Enterprise",
    tagline: "Uncompromising scale and security.",
    description: "For large organizations requiring maximum performance, security, and custom integrations. The Enterprise plan provides a dedicated infrastructure, multi-chain deployment, and a dedicated team of Web3 experts.",
    price: "Custom Pricing",
    features: [
      "Dedicated Private Infrastructure",
      "Multi-Chain Deployment (Ethereum, Base, Solana, etc.)",
      "Dedicated Account & Success Manager",
      "Custom API & Backend Integration",
      "SLA Guarantees & Comprehensive Auditing"
    ],
    benefits: [
      "Maximum performance and uptime for mission-critical applications.",
      "Seamless integration with your existing Web2 infrastructure.",
      "White-glove service from initial scoping to post-launch."
    ],
    icon: Shield,
    color: "from-[#6366F1] to-[#8B5CF6]"
  },
  "dapp-development": {
    name: "Custom DApp Development",
    tagline: "Bespoke Web3 engineering from the ground up.",
    description: "When templates aren't enough, our elite team of Web3 developers builds your vision from scratch. We handle the entire lifecycle: UI/UX design, custom smart contract engineering, rigorous auditing, and frontend integration.",
    price: "From ₹7.5L",
    features: [
      "End-to-End Bespoke Engineering",
      "Custom Smart Contract Development",
      "Premium UI/UX Design tailored to your brand",
      "Rigorous Security Auditing & QA",
      "Ongoing Maintenance & Upgrades"
    ],
    benefits: [
      "No compromises—build exactly what your business needs.",
      "Stand out with a unique, premium user experience.",
      "Rest easy knowing your code is battle-tested and secure."
    ],
    icon: Code,
    color: "from-[#06B6D4] to-[#3B82F6]"
  }
};

export default function ProductDetails() {
  const { productId } = useParams();
  const product = productId ? productsData[productId] : null;

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="bg-[#0A0B0E] min-h-screen pt-8">
      <Helmet>
        <title>{product.name} | TrustHash Solutions</title>
        <meta name="description" content={product.description} />
      </Helmet>

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-[#22252D]">
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[500px] h-[500px] opacity-10 blur-[120px] rounded-full pointer-events-none bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6]" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/products" className="inline-flex items-center text-sm font-medium text-[#888] hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12141A] border border-[#22252D] text-sm font-semibold text-[#3B82F6] tracking-wide mb-6">
                <product.icon className="w-4 h-4" /> {product.name.split(' ')[0]} Solution
              </div>
              <h1 className="text-4xl sm:text-6xl font-serif text-white tracking-tight leading-tight mb-6">
                {product.name}
              </h1>
              <p className="text-xl text-[#3B82F6] font-medium mb-6">
                {product.tagline}
              </p>
              <p className="text-lg text-[#888] leading-relaxed mb-10">
                {product.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-base" asChild>
                  <Link to={product.price.toLowerCase().includes('custom') ? `/contact?interest=${productId}` : `/checkout/${productId}`}>
                    {product.price.toLowerCase().includes('custom') ? 'Contact Sales' : 'Get Started Today'}
                  </Link>
                </Button>
                <div className="flex items-center px-6 border border-[#22252D] rounded-xl bg-[#12141A]">
                  <span className="text-[#888] mr-2 text-sm">Starting at</span>
                  <span className="text-white font-serif text-xl">{product.price}</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/20 to-transparent rounded-3xl blur-xl" />
              <div className="relative bg-[#12141A] border border-[#22252D] rounded-3xl p-10 shadow-2xl overflow-hidden group">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity" />
                <h3 className="text-2xl font-serif text-white mb-8 border-b border-[#22252D] pb-4">Key Features</h3>
                <ul className="space-y-6">
                  {product.features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start">
                      <div className="w-8 h-8 rounded-lg bg-[#0A0B0E] border border-[#22252D] flex items-center justify-center mr-4 flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />
                      </div>
                      <span className="text-[#e0e0e0] leading-relaxed pt-1">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#0A0B0E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl mb-4">Why choose this solution?</h2>
            <p className="text-[#888]">Designed to deliver maximum value and competitive advantage.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.benefits.map((benefit: string, i: number) => (
              <div key={i} className="bg-[#12141A] border border-[#22252D] rounded-2xl p-8 hover:border-[#3B82F6]/50 transition-colors">
                <div className="text-4xl font-serif text-[#22252D] font-black mb-4">0{i + 1}</div>
                <p className="text-[#e0e0e0] leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <section className="bg-gradient-to-b from-[#12141A] to-[#0A0B0E] border-t border-[#22252D] py-12">
        <div className="mx-auto max-w-4xl text-center px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-5xl text-white mb-6 tracking-tight">Ready to leverage {product.name}?</h2>
          <p className="text-base sm:text-lg text-[#888] mb-10 max-w-2xl mx-auto">
            Contact our experts today to discuss how this solution can be tailored to your specific business requirements.
          </p>
          <Button size="lg" className="h-12 px-10 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-base" asChild>
            <Link to={`/contact?product=${productId}`}>Request Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
