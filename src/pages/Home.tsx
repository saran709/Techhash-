import { Link } from "react-router";
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Code, Layers, Zap, Globe, Coins, Shield, Box, Network, Lock, Cpu, BarChart } from "lucide-react";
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
      <section className="relative overflow-hidden bg-[#0A0B0E] pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pb-12">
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
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="w-full sm:w-auto h-12 px-8 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-base" asChild>
              <Link to="/contact">Discuss Your Project <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 rounded-xl border-[#22252D] hover:bg-[#12141A] text-white text-base" asChild>
              <Link to="/products">Explore Solutions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section className="border-y border-[#22252D] bg-[#0A0B0E] py-8 overflow-hidden flex">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col sm:flex-row items-center justify-between gap-8">
          <p className="text-xs uppercase tracking-widest text-[#555] font-bold whitespace-nowrap">Supported Technologies</p>
          <div className="flex flex-wrap justify-center sm:justify-end gap-8 sm:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Ethereum', 'Solana', 'Polygon', 'Base', 'Arbitrum', 'Optimism'].map((tech) => (
              <span key={tech} className="text-white font-serif font-bold text-lg">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-12 bg-[#0A0B0E] relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-8">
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

      {/* Industry Solutions / Verticals */}
      <section className="py-12 bg-[#12141A] border-t border-[#22252D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl mb-6">Built for every industry</h2>
              <p className="text-[#888] mb-8 leading-relaxed">
                Blockchain is reshaping global commerce. We engineer robust, scalable solutions tailored to the unique regulatory and technical demands of major industry verticals.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "DeFi Protocols", icon: BarChart, desc: "Automated market makers, lending protocols, and yield aggregators." },
                  { title: "Supply Chain", icon: Box, desc: "Immutable tracking and verifiable provenance systems." },
                  { title: "Enterprise Identity", icon: Lock, desc: "Zero-knowledge proofs and decentralized identity management." },
                  { title: "Tokenization", icon: Network, desc: "Real-world asset (RWA) tokenization and fractional ownership." }
                ].map((vertical, i) => (
                  <div key={i} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-2">
                      <vertical.icon className="w-5 h-5 text-[#3B82F6]" />
                      <h4 className="text-white font-bold">{vertical.title}</h4>
                    </div>
                    <p className="text-sm text-[#555] leading-relaxed">{vertical.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/10 to-[#8B5CF6]/10 rounded-3xl blur-2xl" />
              <div className="relative bg-[#0A0B0E] border border-[#22252D] rounded-3xl p-8 overflow-hidden">
                <div className="flex justify-between items-center border-b border-[#22252D] pb-4 mb-6">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                  </div>
                  <span className="text-xs text-[#555] font-mono">Live Architecture</span>
                </div>
                
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#12141A] border border-[#22252D]">
                    <span className="text-[#888]">1. Smart Contract Execution</span>
                    <span className="text-green-400 text-xs px-2 py-1 bg-green-400/10 rounded">Optimal</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#12141A] border border-[#22252D]">
                    <span className="text-[#888]">2. Node Synchronization</span>
                    <span className="text-green-400 text-xs px-2 py-1 bg-green-400/10 rounded">99.9%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-[#12141A] border border-[#22252D]">
                    <span className="text-[#888]">3. Cryptographic Verification</span>
                    <span className="text-blue-400 text-xs px-2 py-1 bg-blue-400/10 rounded">Secured</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-12 bg-[#0A0B0E] border-t border-[#22252D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <div className="mx-auto max-w-3xl text-center mb-8">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl">Our Engineering Process</h2>
            <p className="mt-4 text-[#888]">A rigorous, security-first methodology from ideation to mainnet launch.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Architecture planning, tokenomics mapping, and protocol selection." },
              { step: "02", title: "Development", desc: "Iterative smart contract engineering and full-stack integration." },
              { step: "03", title: "Auditing", desc: "Rigorous internal and external security audits on all contracts." },
              { step: "04", title: "Deployment", desc: "Mainnet launch, liquidity provisioning, and ongoing monitoring." }
            ].map((phase, i) => (
              <div key={i} className="relative">
                {i !== 3 && <div className="hidden lg:block absolute top-6 left-1/2 w-full h-[1px] bg-gradient-to-r from-[#22252D] to-transparent" />}
                <div className="relative z-10 w-12 h-12 bg-[#12141A] border border-[#3B82F6]/50 rounded-full flex items-center justify-center text-white font-serif font-bold text-lg mb-6 shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)]">
                  {phase.step}
                </div>
                <h4 className="text-white text-xl font-bold mb-3">{phase.title}</h4>
                <p className="text-[#888] text-sm leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 bg-[#12141A] border-y border-[#22252D]/50 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#3B82F6] opacity-5 blur-[120px] rounded-full pointer-events-none transform -translate-y-1/2" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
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
                  <div className="h-12 w-28 rounded-xl overflow-hidden shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] bg-white/5 flex items-center justify-center p-2">
                    <img src="/logo.png" alt="TrustHash Logo" className="max-h-full max-w-full object-contain" />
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
      <section className="bg-[#0A0B0E] py-12 sm:py-16">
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
