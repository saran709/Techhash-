import { Link } from "react-router";
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Cpu, Code, Layers, Zap, Globe, Coins, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>TrustHash Solutions | Building Trust. Powering Innovation.</title>
        <meta name="description" content="Web3 and Blockchain solutions company providing blockchain consulting, DAO solutions, DApp launch platforms, and custom DApp development." />
      </Helmet>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0A0B0E] pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#3B82F6] opacity-10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-[#8B5CF6] opacity-10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12141A] border border-[#22252D] text-xs font-semibold text-[#3B82F6] tracking-wide mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3B82F6] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3B82F6]"></span>
            </span>
            Next-Gen Web3 Infrastructure
          </div>
          
          <h1 className="font-serif text-5xl tracking-tight text-white sm:text-7xl mb-8 leading-tight">
            Building Trust. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]">Powering Innovation.</span>
          </h1>
          
          <p className="mt-6 text-lg sm:text-xl text-[#888] max-w-2xl mx-auto leading-relaxed">
            We are a premier Web3 and blockchain solutions company providing expert consulting, 
            DAO infrastructure, DApp launch platforms, and end-to-end custom DApp development.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="w-full sm:w-auto h-12 px-8 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-base" asChild>
              <Link to="/contact">Discuss Your Project <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 rounded-xl border-[#22252D] hover:bg-[#12141A] text-white text-base" asChild>
              <Link to="/products">Explore Solutions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-24 bg-[#0A0B0E] relative border-t border-[#22252D]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl">Comprehensive Web3 Services</h2>
            <p className="mt-4 text-[#888]">From strategic consulting to full-scale enterprise development.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: "blockchain-consultancy", title: "Blockchain Consulting", desc: "Expert guidance to help your business adopt, integrate and scale with blockchain technology.", icon: Globe },
              { id: "dao-governance", title: "DAO & Token Staking", desc: "Complete DAO governance and token staking portals to build trust and drive community participation.", icon: Coins },
              { id: "dapp-launcher-starter", title: "DApp Launcher Starter", desc: "Launch your own DApp quickly with no-code templates. Everything you need to go live.", icon: Zap },
              { id: "dapp-launcher-pro", title: "DApp Launcher Pro", desc: "Custom-built DApps with powerful features, real-time analytics and expert support.", icon: Layers },
              { id: "dapp-launcher-enterprise", title: "DApp Launcher Enterprise", desc: "Fully customized DApps with multi-chain support and dedicated account management.", icon: Shield },
              { id: "dapp-development", title: "Custom DApp Development", desc: "End-to-end custom smart contract and Web3 development tailored to your exact business needs.", icon: Code },
            ].map((service, i) => (
              <div key={i} className="group relative flex flex-col p-8 bg-[#12141A] rounded-2xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-all overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#3B82F6]/0 to-transparent group-hover:via-[#3B82F6] transition-all duration-500" />
                <div className="w-12 h-12 bg-[#0A0B0E] border border-[#22252D] rounded-xl flex items-center justify-center text-[#3B82F6] mb-6 group-hover:scale-110 group-hover:shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)] transition-all">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-white mb-3 group-hover:text-[#3B82F6] transition-colors">{service.title}</h3>
                <p className="text-sm text-[#888] leading-relaxed mb-8 flex-1">{service.desc}</p>
                <Link to={`/products/${service.id}`} className="inline-flex items-center text-sm font-semibold text-white group-hover:text-[#3B82F6] transition-colors mt-auto">
                  Learn more <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#12141A] border-y border-[#22252D]/50 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#3B82F6] opacity-5 blur-[120px] rounded-full pointer-events-none transform -translate-y-1/2" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl mb-6">Why Choose TrustHash Solutions?</h2>
              <p className="text-[#888] mb-8 leading-relaxed">
                We don't just write code; we build resilient, future-proof ecosystems. Our approach combines rigorous security standards, cutting-edge technology, and a deep understanding of tokenomics.
              </p>
              <ul className="space-y-4">
                {[
                  "Security-First Smart Contracts",
                  "Multi-Chain Expertise (Ethereum, Base, Polygon, Solana)",
                  "Transparent & Scalable Architecture",
                  "End-to-End Delivery & Post-Launch Support"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <ShieldCheck className="w-5 h-5 text-[#3B82F6] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-[#e0e0e0]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/20 to-transparent rounded-3xl blur-xl" />
              <div className="relative bg-[#0A0B0E] border border-[#22252D] rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center gap-4 border-b border-[#22252D] pb-6 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)]">
                    <span className="text-white font-serif text-2xl font-black">TH</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Akil Aswinth R</h4>
                    <p className="text-[#888] text-sm">Founder, TrustHash Solutions</p>
                  </div>
                </div>
                <p className="text-white font-serif text-xl italic leading-relaxed">
                  "Our mission is to bridge the gap between traditional business and decentralized technology, ensuring every solution we build is secure, scalable, and tailored to empower innovation."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A0B0E] py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-5xl text-white mb-6 tracking-tight">Ready to build the future?</h2>
          <p className="text-base sm:text-lg text-[#888] mb-10 max-w-2xl mx-auto">
            Partner with TrustHash Solutions to bring your Web3 vision to life.
          </p>
          <Button size="lg" className="h-12 px-8 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-base" asChild>
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
