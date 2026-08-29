import { Link } from "react-router";
import { Target, Eye, ShieldCheck, Zap, Globe, Cpu, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

export default function About() {
  return (
    <div className="bg-[#0A0B0E] min-h-screen">
      <Helmet>
        <title>About Us | TrustHash Solutions</title>
        <meta name="description" content="Learn about TrustHash Solutions, founded by Akil Aswinth R, and our mission to power innovation with secure Web3 infrastructure." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-12 border-b border-[#22252D]">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#3B82F6] opacity-10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl tracking-tight text-white sm:text-7xl mb-8">
            Pioneering the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]">Trust</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#888] max-w-3xl mx-auto leading-relaxed">
            At TrustHash Solutions, we are architects of the decentralized web. We build resilient, transparent, and scalable Web3 infrastructure that empowers businesses to innovate without boundaries.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-12 bg-[#12141A] relative overflow-hidden border-b border-[#22252D]">
        <div className="absolute top-1/2 left-0 -ml-20 w-80 h-80 bg-[#8B5CF6] opacity-10 blur-[100px] rounded-full pointer-events-none transform -translate-y-1/2" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/20 to-[#8B5CF6]/20 rounded-3xl blur-xl" />
              <div className="relative bg-[#0A0B0E] border border-[#22252D] rounded-3xl p-10 shadow-2xl overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
                <div className="h-16 w-36 mb-8 rounded-2xl overflow-hidden shadow-[0_0_30px_-5px_rgba(59,130,246,0.6)] bg-white/5 flex items-center justify-center p-3">
                  <img src="/logo.png" alt="TrustHash Logo" className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="text-3xl font-serif text-white mb-2">Akil Aswinth R</h3>
                <p className="text-[#3B82F6] font-medium tracking-wide uppercase text-sm mb-6">Founder & Visionary</p>
                <p className="text-[#888] leading-relaxed mb-6 italic">
                  "Web3 is not just about technology; it's about fundamentally redesigning how trust is established and maintained in a digital society. At TrustHash, we are building the foundation for that future."
                </p>
                <div className="flex items-center gap-4 text-sm font-semibold text-white">
                  <span className="flex items-center gap-2"><Target className="w-4 h-4 text-[#3B82F6]"/> Innovator</span>
                  <span className="text-[#22252D]">•</span>
                  <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#3B82F6]"/> Builder of Trust</span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl mb-6">Our Story</h2>
              <p className="text-[#888] mb-6 leading-relaxed">
                TrustHash Solutions was founded on a singular vision by Akil Aswinth R: to abstract away the complexities of decentralized technologies so that businesses can build, launch, and scale applications on the blockchain with zero friction.
              </p>
              <p className="text-[#888] leading-relaxed mb-8">
                We observed that while the promise of Web3 was immense, the barrier to entry was prohibitively high. Businesses struggled with complex smart contracts, security vulnerabilities, and fragmented infrastructure. TrustHash was built to bridge this gap, providing enterprise-grade, secure, and intuitive solutions for the decentralized era.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-[#0A0B0E] rounded-2xl border border-[#22252D]">
                  <Eye className="w-6 h-6 text-[#3B82F6] mb-4" />
                  <h4 className="text-white font-bold mb-2">Vision</h4>
                  <p className="text-sm text-[#888]">To be the global standard for secure, transparent Web3 infrastructure.</p>
                </div>
                <div className="p-6 bg-[#0A0B0E] rounded-2xl border border-[#22252D]">
                  <Target className="w-6 h-6 text-[#8B5CF6] mb-4" />
                  <h4 className="text-white font-bold mb-2">Mission</h4>
                  <p className="text-sm text-[#888]">Powering innovation by making blockchain technology accessible and reliable.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-12 bg-[#0A0B0E] border-b border-[#22252D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-8">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl">Our Engineering Philosophy</h2>
            <p className="mt-4 text-[#888]">The foundational principles that guide every line of code we write.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Lock, title: "Zero-Trust Security", desc: "Security isn't a feature; it's a prerequisite. We utilize formal verification, rigorous fuzz testing, and external auditing to ensure mathematical certainty in our smart contracts." },
              { icon: Cpu, title: "Scalable Architecture", desc: "We design for the future. Our architectures leverage Layer-2 scaling solutions and modular design patterns to ensure your DApp can handle explosive growth without gas spikes." },
              { icon: Globe, title: "Decentralized by Design", desc: "We minimize single points of failure. From IPFS storage to decentralized governance modules, we stay true to the ethos of Web3." }
            ].map((principle, i) => (
              <div key={i} className="bg-[#12141A] p-8 rounded-3xl border border-[#22252D] hover:border-[#3B82F6]/30 transition-all">
                <div className="w-14 h-14 bg-[#0A0B0E] border border-[#22252D] rounded-2xl flex items-center justify-center text-[#3B82F6] mb-6">
                  <principle.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{principle.title}</h3>
                <p className="text-[#888] leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / Value Prop */}
      <section className="py-12 bg-[#12141A] border-b border-[#22252D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { icon: ShieldCheck, stat: "100%", label: "Secure Smart Contracts" },
              { icon: Zap, stat: "10x", label: "Faster Deployment" },
              { icon: Globe, stat: "Multi", label: "Chain Support" },
              { icon: Eye, stat: "24/7", label: "Dedicated Support" }
            ].map((item, i) => (
              <div key={i} className="bg-[#0A0B0E] border border-[#22252D] rounded-3xl p-8 flex flex-col justify-center items-center text-center hover:border-[#3B82F6]/50 transition-colors">
                <item.icon className="w-8 h-8 text-[#3B82F6] mb-4" />
                <span className="font-serif text-4xl text-white mb-2">{item.stat}</span>
                <span className="text-sm font-semibold text-[#888]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-[#12141A] to-[#0A0B0E] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl text-center px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-5xl text-white mb-6 tracking-tight">Join the decentralized revolution</h2>
          <p className="text-base sm:text-lg text-[#888] mb-10 max-w-2xl mx-auto">
            Ready to build trust and power innovation for your business? Connect with our team to start your Web3 journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="h-12 px-8 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-base" asChild>
              <Link to="/contact">Contact Founder</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 rounded-xl border-[#22252D] hover:bg-[#22252D] text-white text-base" asChild>
              <Link to="/products">View Solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
