import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText, Download } from "lucide-react";

export default function DashboardBilling() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.currentUser) return;
    const fetchInvoices = async () => {
      try {
        const q = query(collection(db, "invoices"), where("user_id", "==", auth.currentUser?.uid));
        const snap = await getDocs(q);
        setInvoices(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err: any) {
        setError(err.message || "Error fetching invoices.");
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading invoices...</div>;
  if (error) return <div className="p-8 text-red-500 bg-red-500/10 rounded-lg">{error}</div>;

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl tracking-tight text-white">Billing & Invoices</h2>
      
      <div className="bg-[#111] rounded-lg border border-[#222] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-white">Invoice History</h3>
        </div>
        <div className="p-6">
          {invoices.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-8 h-8 text-[#333] mx-auto mb-4" />
              <p className="text-[#888] text-sm">No invoices found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-[10px] uppercase font-bold tracking-widest text-[#555] border-b border-[#222]">
                  <tr>
                    <th className="px-4 py-3 font-normal">Invoice #</th>
                    <th className="px-4 py-3 font-normal">Date</th>
                    <th className="px-4 py-3 font-normal">Amount</th>
                    <th className="px-4 py-3 font-normal">Status</th>
                    <th className="px-4 py-3 font-normal text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222]">
                  {invoices.map(invoice => (
                    <tr key={invoice.id} className="hover:bg-[#161616] transition-colors">
                      <td className="px-4 py-4 font-mono text-white">{invoice.invoice_number}</td>
                      <td className="px-4 py-4">{invoice.issued_at ? formatDate(invoice.issued_at.toDate()) : 'N/A'}</td>
                      <td className="px-4 py-4 font-mono text-white">{formatCurrency(invoice.total_amount)}</td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-widest bg-[#0a0a0a] border border-green-900/50 text-green-500">
                          Paid
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button onClick={() => alert("Downloading invoice PDF (coming soon)...")} className="text-[#F27D26] hover:text-[#e06c1c] transition-colors flex items-center justify-end w-full gap-2">
                           <Download className="w-3 h-3" />
                           <span className="text-[10px] font-bold uppercase tracking-widest">Download</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
