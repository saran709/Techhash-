import { Link } from "react-router";
import { ArrowRight, Code, Cpu, GraduationCap, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>TrustHash Solutions - Enterprise Blockchain & AI Services</title>
        <meta name="description" content="Enterprise-grade Blockchain, AI, and Software Development services for startups and institutions. Scale seamlessly with TrustHash Solutions." />
      </Helmet>
      {/* Hero Section */}
      <section className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8 bg-[#0A0B0E] text-white overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F27D26]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12141A] border border-[#22252D] mb-8">
            <span className="w-2 h-2 rounded-full bg-[#F27D26] animate-pulse" />
            <span className="text-xs font-semibold text-[#888]">Enterprise Technology Partner</span>
          </div>
          
          <h1 className="font-serif text-5xl tracking-tight sm:text-6xl lg:text-7xl text-white mb-6 leading-[1.1]">
            Build the Future with <br className="hidden sm:block" />
            <span className="text-[#F27D26]">TrustHash Solutions</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-[#888] leading-relaxed">
            We provide enterprise-grade Blockchain, AI, and comprehensive Software Development services to help startups and institutions scale seamlessly.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="default" asChild className="w-full sm:w-auto">
              <Link to="/products">Explore Solutions</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <Link to="/contact?type=consulting">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-24 sm:py-32 bg-[#12141A] border-y border-[#22252D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-serif text-3xl tracking-tight text-white sm:text-4xl">Our Pillars of Excellence</h2>
            <p className="mt-4 text-[#888]">
              We specialize in cutting-edge technologies to future-proof your business infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Blockchain", desc: "Smart contracts, DApps, and decentralized infrastructure." },
              { icon: Cpu, title: "Artificial Intelligence", desc: "Intelligent automation and predictive modeling solutions." },
              { icon: Code, title: "Software Dev", desc: "End-to-end full stack web and mobile development." },
              { icon: GraduationCap, title: "EdTech", desc: "Empowering institutions with learning management systems." }
            ].map((pillar, i) => (
              <div key={i} className="flex flex-col p-8 bg-[#0A0B0E] rounded-2xl border border-[#22252D] hover:border-[#F27D26]/50 transition-colors group">
                <div className="w-12 h-12 bg-[#12141A] border border-[#22252D] rounded-xl flex items-center justify-center text-[#F27D26] mb-6 group-hover:scale-110 transition-transform">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{pillar.title}</h3>
                <p className="text-sm text-[#888] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products / Pricing Teaser */}
      <section className="py-24 bg-[#0A0B0E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-white">Featured Solutions</h2>
              <p className="mt-2 text-[#888] text-sm">Pre-built frameworks and custom enterprise services.</p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link to="/products" className="flex items-center gap-2">
                View all products <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Tier 1 */}
            <div className="bg-[#12141A] p-8 rounded-2xl border border-[#22252D] flex flex-col">
              <div className="mb-6">
                <span className="text-[#888] text-sm font-semibold tracking-wide uppercase">Starter</span>
                <h3 className="text-2xl font-serif text-white mt-2">DAppLaunchr</h3>
                <p className="mt-3 text-sm text-[#888] leading-relaxed">Template-based subscription with pre-audited smart contracts and one-click deployment.</p>
              </div>
              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-4xl font-serif text-white tracking-tight">₹19,200</span>
                <span className="text-sm text-[#888]">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {['1 Smart Contract Template', 'Basic UI/UX Kit', 'Community Support'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#888]">
                    <CheckCircle2 className="w-4 h-4 text-[#F27D26]" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild className="w-full">
                <Link to="/products/starter">View Details</Link>
              </Button>
            </div>

            {/* Tier 2 */}
            <div className="bg-[#12141A] p-8 rounded-2xl border border-[#F27D26]/30 shadow-[0_0_30px_-5px_rgba(242,125,38,0.1)] flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#F27D26]/0 via-[#F27D26] to-[#F27D26]/0" />
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F27D26] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Most Popular
              </div>
              <div className="mb-6 mt-2">
                <span className="text-[#F27D26] text-sm font-semibold tracking-wide uppercase">Pro Module</span>
                <h3 className="text-2xl font-serif text-white mt-2">DAppLaunchr Pro</h3>
                <p className="mt-3 text-sm text-[#888] leading-relaxed">Custom smart-contract building plus access to an NFT/DeFi module library.</p>
              </div>
              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-4xl font-serif text-white tracking-tight">₹48,200</span>
                <span className="text-sm text-[#888]">one-time</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {['Custom Contract Logic', 'NFT & DeFi Modules', 'Priority Email Support', 'Free Contract Audit'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#F27D26]" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="default" asChild className="w-full">
                <Link to="/products/pro">Get Started</Link>
              </Button>
            </div>

            {/* Tier 3 */}
            <div className="bg-[#12141A] p-8 rounded-2xl border border-[#22252D] flex flex-col">
              <div className="mb-6">
                <span className="text-[#888] text-sm font-semibold tracking-wide uppercase">Enterprise</span>
                <h3 className="text-2xl font-serif text-white mt-2">Custom Dev</h3>
                <p className="mt-3 text-sm text-[#888] leading-relaxed">Full managed build: multi-chain support, UI/UX design, QA testing — end-to-end delivery.</p>
              </div>
              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-xl text-[#888]">From</span>
                <span className="text-4xl font-serif text-white tracking-tight">₹7.2L</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {['Dedicated Project Manager', 'Custom Architecture', 'Full Stack Development', '24/7 SLA Support'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#888]">
                    <CheckCircle2 className="w-4 h-4 text-[#F27D26]" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild className="w-full">
                <Link to="/products/dev-service">Talk to Sales</Link>
              </Button>
            </div>
          </div>
          
          <div className="mt-8 sm:hidden">
            <Button variant="ghost" asChild className="w-full">
              <Link to="/products" className="flex items-center justify-center gap-2">
                View all products <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Trust Signals & CTA */}
      <section className="bg-gradient-to-b from-[#0A0B0E] to-[#12141A] border-t border-[#22252D] py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-5xl text-white mb-6 tracking-tight">Ready to transform your vision?</h2>
          <p className="text-base sm:text-lg text-[#888] mb-10 max-w-2xl mx-auto">
            Join forward-thinking businesses building the future with TrustHash Solutions. Our experts are ready to architect your next breakthrough.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="default" asChild>
              <Link to="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
