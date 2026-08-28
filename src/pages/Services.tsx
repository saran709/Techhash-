import { Link } from "react-router";
import { ArrowRight, ChevronRight, Globe, Code, Coins, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

export default function Services() {
  const services = [
    {
      id: "blockchain-consultancy",
      title: "Blockchain Consulting",
      desc: "Expert guidance to help your business adopt, integrate and scale with blockchain technology. We provide tokenomics design, architecture planning, and strategic roadmaps.",
      icon: Globe
    },
    {
      id: "dapp-development",
      title: "Custom DApp Development",
      desc: "From idea to deployment, we deliver end-to-end bespoke Web3 engineering tailored to your business needs, including custom smart contracts and UI/UX design.",
      icon: Code
    },
    {
      id: "dao-governance",
      title: "DAO Governance Portal",
      desc: "A complete DAO governance and token staking portal to build trust, drive participation, and grow your decentralized ecosystem securely.",
      icon: Coins
    }
  ];

  return (
    <div className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#0A0B0E] min-h-screen">
      <Helmet>
        <title>Services | TrustHash Solutions</title>
        <meta name="description" content="Explore our bespoke Web3 services including Blockchain Consulting, Custom DApp Development, and DAO Governance." />
      </Helmet>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#8B5CF6] opacity-10 blur-[100px] rounded-full pointer-events-none" />
          <h1 className="relative font-serif text-4xl tracking-tight text-white sm:text-6xl mb-6">Our Services</h1>
          <p className="relative text-base sm:text-xl text-[#888]">Bespoke engineering and consulting for complex Web3 requirements.</p>
        </div>
        
        <div className="space-y-8 max-w-4xl mx-auto">
          {services.map((service, i) => (
            <div key={service.id} className="group relative flex flex-col sm:flex-row items-start sm:items-center p-8 sm:p-10 bg-[#12141A] rounded-3xl border border-[#22252D] hover:border-[#3B82F6]/50 transition-all overflow-hidden gap-8">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#3B82F6]/0 to-transparent group-hover:via-[#3B82F6] transition-all duration-500" />
              
              <div className="w-16 h-16 bg-[#0A0B0E] border border-[#22252D] rounded-2xl flex items-center justify-center text-[#3B82F6] group-hover:scale-110 group-hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.4)] transition-all flex-shrink-0">
                <service.icon className="w-8 h-8" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-[#3B82F6] transition-colors">{service.title}</h3>
                <p className="text-base text-[#888] leading-relaxed mb-6 sm:mb-0">{service.desc}</p>
              </div>
              
              <div className="w-full sm:w-auto mt-4 sm:mt-0">
                <Link to={`/products/${service.id}`} className="block">
                  <Button variant="outline" className="w-full sm:w-auto h-12 px-8 rounded-xl border-[#22252D] hover:bg-[#3B82F6] hover:text-white hover:border-[#3B82F6] text-white text-base transition-all">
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
