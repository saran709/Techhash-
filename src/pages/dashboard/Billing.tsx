import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText, Download } from "lucide-react";
import jsPDF from "jspdf";
import "jspdf-autotable";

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

  const handleDownloadPDF = (invoice: any) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text("TAX INVOICE", 14, 22);
    
    doc.setFontSize(10);
    doc.text("TrustHash Solutions", 14, 30);
    doc.text("Billed To:", 14, 40);
    doc.text(auth.currentUser?.email || "Client", 14, 45);
    if (invoice.company) doc.text(invoice.company, 14, 50);
    if (invoice.gstin) doc.text(`GSTIN: ${invoice.gstin}`, 14, 55);

    doc.text(`Invoice Number: ${invoice.invoice_number}`, 130, 30);
    doc.text(`Date: ${invoice.issued_at ? formatDate(invoice.issued_at.toDate()) : 'N/A'}`, 130, 35);
    doc.text(`Order ID: ${invoice.order_id}`, 130, 40);

    // Table
    (doc as any).autoTable({
      startY: 70,
      head: [['Description', 'Base Amount', 'GST (18%)', 'Total']],
      body: [
        [
          `Subscription / Service`,
          formatCurrency(invoice.base_amount || 0),
          formatCurrency(invoice.gst_amount || 0),
          formatCurrency(invoice.total_amount || 0)
        ]
      ],
      theme: 'grid',
      headStyles: { fillColor: [242, 125, 38] }
    });

    doc.save(`${invoice.invoice_number}.pdf`);
  };

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading invoices...</div>;
  if (error) return <div className="p-8 text-red-500 bg-red-500/10 rounded-2xl">{error}</div>;

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl tracking-tight text-white">Billing & Invoices</h2>
      
      <div className="bg-[#12141A] rounded-2xl border border-[#22252D] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#22252D]">
          <h3 className="text-xs uppercase font-semibold tracking-widest text-white">Invoice History</h3>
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
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-4 py-3 font-normal whitespace-nowrap">Invoice #</th>
                    <th className="px-4 py-3 font-normal whitespace-nowrap">Date</th>
                    <th className="px-4 py-3 font-normal whitespace-nowrap">Amount</th>
                    <th className="px-4 py-3 font-normal whitespace-nowrap">Status</th>
                    <th className="px-4 py-3 font-normal text-right whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {invoices.map(invoice => (
                    <tr key={invoice.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-4 py-4 font-mono text-white whitespace-nowrap">{invoice.invoice_number}</td>
                      <td className="px-4 py-4 whitespace-nowrap">{invoice.issued_at ? formatDate(invoice.issued_at.toDate()) : 'N/A'}</td>
                      <td className="px-4 py-4 font-mono text-white whitespace-nowrap">{formatCurrency(invoice.total_amount)}</td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border border-green-900/50 text-green-500">
                          Paid
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right whitespace-nowrap">
                        <button onClick={() => handleDownloadPDF(invoice)} className="text-[#F27D26] hover:text-[#e06c1c] transition-colors flex items-center justify-end w-full gap-2">
                           <Download className="w-3 h-3" />
                           <span className="text-xs font-bold uppercase tracking-widest">Download</span>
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
