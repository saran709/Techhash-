import { collection, getDocs, doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

const initialProducts = [
  {
    id: "starter",
    name: "DAppLaunchr Starter",
    tier: "starter",
    price: 19200,
    currency: "INR",
    billing_type: "monthly",
    description: "Template-based subscription with pre-built templates, pre-audited smart contracts and one-click deployment. No custom development.",
    features: ["Pre-built templates", "Pre-audited smart contracts", "One-click deployment", "Community support"],
    is_active: true,
    sort_order: 1
  },
  {
    id: "pro",
    name: "DAppLaunchr Pro",
    tier: "pro",
    price: 48200,
    currency: "INR",
    billing_type: "one-time",
    description: "Custom smart-contract building plus access to an NFT/DeFi module library.",
    features: ["Custom smart-contracts", "NFT module library", "DeFi module library", "Priority support"],
    is_active: true,
    sort_order: 2
  },
  {
    id: "dev-service",
    name: "DApp Development Service",
    tier: "service",
    price: 724000,
    currency: "INR",
    billing_type: "one-time",
    description: "Full managed build: multi-chain support, UI/UX design, QA testing — end-to-end delivery.",
    features: ["Multi-chain support", "Custom UI/UX design", "Dedicated QA testing", "End-to-end delivery"],
    is_active: true,
    sort_order: 3
  },
  {
    id: "enterprise",
    name: "DAppLaunchr Enterprise",
    tier: "enterprise",
    price: 2412000,
    currency: "INR",
    billing_type: "one-time",
    description: "White-glove plan: multi-chain custom infrastructure, dedicated account manager, ongoing support.",
    features: ["Multi-chain custom infrastructure", "Dedicated account manager", "24/7 Priority Support", "SLA guarantees"],
    is_active: true,
    sort_order: 4
  },
  {
    id: "dao-portal",
    name: "DAO Governance & Token Staking Portal",
    tier: "addon",
    price: 28000,
    currency: "INR",
    billing_type: "one-time",
    description: "Add-on module: community voting portal plus staking contracts and UI.",
    features: ["Community voting portal", "Staking smart contracts", "Custom UI integration"],
    is_active: true,
    sort_order: 5
  },
  {
    id: "consulting",
    name: "Blockchain Consulting",
    tier: "addon",
    price: 35000,
    currency: "INR",
    billing_type: "per-session",
    description: "Advisory engagement: architecture guidance, project scoping, technical decision support.",
    features: ["Architecture guidance", "Project scoping", "Technical decision support"],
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
