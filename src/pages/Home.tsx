import { Link } from "react-router";
import { ArrowRight, Code, Cpu, GraduationCap, LayoutDashboard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8 bg-[#050505] text-[#e5e5e5] overflow-hidden border-b border-[#222]">
        <div className="relative mx-auto max-w-5xl text-center">
          <h1 className="font-serif text-4xl tracking-tight sm:text-5xl lg:text-6xl text-white">
            Enterprise <span className="text-[#F27D26]">Infrastructure</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-lg text-[#888] leading-relaxed">
            TrustHash Solutions provides enterprise-grade Blockchain, AI, and Software Development services to help startups and institutions scale seamlessly.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/products">
              <Button size="lg" variant="default">
                Explore Products
              </Button>
            </Link>
            <Link to="/contact?type=consulting">
              <Button variant="outline" size="lg">
                Book a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-24 sm:py-32 bg-[#0a0a0a] border-b border-[#222]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl">Our Pillars of Excellence</h2>
            <p className="mt-4 text-sm sm:text-base text-[#888]">
              We specialize in cutting-edge technologies to future-proof your business.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center p-6 bg-[#111] rounded-lg border border-[#222] hover:border-[#333] transition-colors">
              <div className="text-[#F27D26] mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">Blockchain</h3>
              <p className="text-[10px] text-[#888] uppercase">Smart contracts, DApps, and decentralized infrastructure.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-[#111] rounded-lg border border-[#222] hover:border-[#333] transition-colors">
              <div className="text-[#F27D26] mb-4">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">AI</h3>
              <p className="text-[10px] text-[#888] uppercase">Intelligent automation and predictive modeling solutions.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-[#111] rounded-lg border border-[#222] hover:border-[#333] transition-colors">
              <div className="text-[#F27D26] mb-4">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">Software Dev</h3>
              <p className="text-[10px] text-[#888] uppercase">End-to-end full stack web and mobile development.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-[#111] rounded-lg border border-[#222] hover:border-[#333] transition-colors">
              <div className="text-[#F27D26] mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">EdTech</h3>
              <p className="text-[10px] text-[#888] uppercase">Empowering institutions with learning management systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12 border-b border-[#222] pb-4">
            <h2 className="font-serif text-3xl tracking-tight text-white">Featured Products</h2>
            <Link to="/products" className="text-[#F27D26] font-bold text-xs uppercase tracking-wider hover:text-[#e06c1c] flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#111] p-6 rounded-lg border border-[#222] flex flex-col hover:border-[#333] transition-colors">
              <p className="text-[10px] uppercase text-[#888] font-bold mb-1">Starter Tier</p>
              <h3 className="text-xl font-bold text-white mb-2">DAppLaunchr</h3>
              <p className="mt-2 text-sm text-[#888] flex-1">Template-based subscription with pre-built templates, pre-audited smart contracts and one-click deployment.</p>
              <div className="mt-6 mb-6 flex items-baseline">
                <span className="text-2xl font-mono text-white tracking-tight">₹19,200</span>
                <span className="text-[10px] text-[#F27D26] ml-2 font-bold uppercase">/month</span>
              </div>
              <Link to="/products/starter" className="mt-auto block">
                <Button variant="outline" className="w-full">View Details</Button>
              </Link>
            </div>
            <div className="bg-[#111] p-6 rounded-lg border border-[#F27D26] shadow-[0_0_15px_rgba(242,125,38,0.1)] flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#F27D26] text-black text-[10px] uppercase font-bold px-3 py-1 rounded-bl-sm">Popular</div>
              <p className="text-[10px] uppercase text-[#F27D26] font-bold mb-1">Pro Tier</p>
              <h3 className="text-xl font-bold text-white mb-2">DAppLaunchr</h3>
              <p className="mt-2 text-sm text-[#888] flex-1">Custom smart-contract building plus access to an NFT/DeFi module library.</p>
              <div className="mt-6 mb-6 flex items-baseline">
                <span className="text-2xl font-mono text-white tracking-tight">₹48,200</span>
                <span className="text-[10px] text-[#888] ml-2 font-bold uppercase">one-time</span>
              </div>
              <Link to="/products/pro" className="mt-auto block">
                <Button variant="default" className="w-full">View Details</Button>
              </Link>
            </div>
            <div className="bg-[#111] p-6 rounded-lg border border-[#222] flex flex-col hover:border-[#333] transition-colors">
              <p className="text-[10px] uppercase text-[#888] font-bold mb-1">Enterprise</p>
              <h3 className="text-xl font-bold text-white mb-2">Dev Service</h3>
              <p className="mt-2 text-sm text-[#888] flex-1">Full managed build: multi-chain support, UI/UX design, QA testing — end-to-end delivery.</p>
              <div className="mt-6 mb-6">
                <span className="text-2xl font-mono text-white tracking-tight">₹7,24,000</span>
              </div>
              <Link to="/products/dev-service" className="mt-auto block">
                <Button variant="outline" className="w-full">View Details</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Trust Signals & CTA */}
      <section className="bg-[#0a0a0a] border-t border-[#222] py-20">
        <div className="mx-auto max-w-4xl text-center px-4 sm:px-6">
          <h2 className="font-serif text-3xl text-white mb-4">Ready to transform your vision into reality?</h2>
          <p className="text-sm text-[#888] mb-10">Join forward-thinking businesses building the future with TrustHash Solutions.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="default">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
