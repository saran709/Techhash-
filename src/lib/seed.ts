import { collection, getDocs, doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const initialProducts = [
  {
    id: "blockchain-consultancy",
    name: "Blockchain Consultancy",
    tier: "service",
    price: 35000,
    currency: "INR",
    billing_type: "per-session",
    description: "Expert guidance to help your business adopt, integrate and scale with blockchain technology.",
    features: [
      "Technology Selection",
      "Architecture Design",
      "Tokenomics",
      "Cost Estimation",
      "Roadmap Planning"
    ],
    is_active: true,
    sort_order: 1
  },
  {
    id: "dao-governance",
    name: "DAO Governance & Token Staking Portal",
    tier: "product",
    price: 250000,
    currency: "INR",
    billing_type: "one-time",
    description: "A complete DAO governance and token staking portal to build trust, drive participation and grow your decentralized ecosystem.",
    features: [
      "Community Governance",
      "Voting Portal",
      "Token Staking",
      "Reward Management",
      "Wallet Integration"
    ],
    is_active: true,
    sort_order: 2
  },
  {
    id: "dapp-launcher-starter",
    name: "DApp Launcher Starter",
    tier: "product",
    price: 2500,
    currency: "INR",
    billing_type: "monthly",
    description: "Launch your own DApp quickly and easily. No coding. No complexity. Everything you need to go live—right from the start.",
    features: [
      "No-Code DApp Builder",
      "Template Deployment",
      "Basic Smart Contracts",
      "Management Dashboard",
      "Ethereum / Base Support"
    ],
    is_active: true,
    sort_order: 3
  },
  {
    id: "dapp-launcher-pro",
    name: "DApp Launcher Pro",
    tier: "product",
    price: 40000,
    currency: "INR",
    billing_type: "annual",
    description: "Custom-built DApps with powerful features, real-time analytics and expert support to scale your Web3 business.",
    features: [
      "Full Custom Smart Contracts",
      "NFT / DeFi Modules",
      "Analytics & Insights",
      "24/7 Expert Support",
      "Multi-Wallet Integration"
    ],
    is_active: true,
    sort_order: 4
  },
  {
    id: "dapp-launcher-enterprise",
    name: "DApp Launcher Enterprise",
    tier: "enterprise",
    price: 1200000,
    currency: "INR",
    billing_type: "custom",
    description: "Fully customized DApps with advanced features, multi-chain support and dedicated account management for Web3 leaders.",
    features: [
      "Multi-chain support (Ethereum, Solana, Polygon)",
      "Advanced features & team training",
      "Dedicated account manager",
      "End-to-end security & compliance",
      "Ongoing maintenance & support"
    ],
    is_active: true,
    sort_order: 5
  },
  {
    id: "dapp-development",
    name: "DApp Development Service",
    tier: "service",
    price: 750000,
    currency: "INR",
    billing_type: "custom",
    description: "From idea to deployment, we deliver end-to-end DApp solutions tailored to your business needs with cutting-edge technology.",
    features: [
      "Custom DApp Development",
      "Smart Contract Development",
      "Web3 Integration",
      "Multi-Chain Solutions",
      "UI/UX Design",
      "Support & Maintenance"
    ],
    is_active: true,
    sort_order: 6
  }
];

export async function seedProductsIfEmpty() {
  const productsRef = collection(db, "products");
  const snap = await getDocs(productsRef);
  if (snap.empty) {
    console.log("Seeding initial products...");
    for (const product of initialProducts) {
      await setDoc(doc(productsRef, product.id), product);
    }
  }
}
