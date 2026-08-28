import { Link } from "react-router";

export default function About() {
  return (
    <div className="bg-[#050505] min-h-[calc(100vh-80px)] pt-20 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl mb-6">
            Pioneering the Future of <span className="text-[#F27D26]">Trust</span>
          </h1>
          <p className="text-lg text-[#888] leading-relaxed">
            At TrustHash Solutions, we believe that the next generation of digital infrastructure must be built on verifiable transparency, cryptographic security, and borderless access. We are a collective of engineers and blockchain veterans dedicated to accelerating Web3 adoption.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="bg-[#0a0a0a] border border-[#222] rounded-lg p-8 h-full">
            <h3 className="text-xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-[#888] mb-6">
              To abstract away the complexities of decentralized technologies so that businesses can build, launch, and scale applications on the blockchain with zero friction.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                <span className="text-[#e5e5e5] text-sm">Enterprise-grade infrastructure</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                <span className="text-[#e5e5e5] text-sm">Automated node deployments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                <span className="text-[#e5e5e5] text-sm">Secure-by-default architecture</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="bg-[#111] border border-[#222] rounded-lg p-6 flex flex-col justify-center items-center text-center">
              <span className="font-mono text-3xl text-white mb-2">99.9%</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#888]">Uptime SLA</span>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-lg p-6 flex flex-col justify-center items-center text-center">
              <span className="font-mono text-3xl text-white mb-2">50M+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#888]">Transactions</span>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-lg p-6 flex flex-col justify-center items-center text-center">
              <span className="font-mono text-3xl text-white mb-2">24/7</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#888]">Expert Support</span>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-lg p-6 flex flex-col justify-center items-center text-center">
              <span className="font-mono text-3xl text-white mb-2">10+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#888]">Supported Chains</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#222] pt-16 text-center">
          <h2 className="font-serif text-3xl text-white mb-6">Ready to transform your infrastructure?</h2>
          <div className="flex items-center justify-center gap-4">
            <Link to="/products" className="bg-white text-black hover:bg-neutral-200 h-10 px-6 inline-flex items-center justify-center rounded-sm text-xs font-bold uppercase tracking-widest transition-colors">
              Explore Products
            </Link>
            <Link to="/contact" className="border border-[#333] hover:border-[#555] text-white bg-[#0a0a0a] h-10 px-6 inline-flex items-center justify-center rounded-sm text-xs font-bold uppercase tracking-widest transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
