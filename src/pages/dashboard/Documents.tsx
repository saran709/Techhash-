import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { formatDate } from "@/lib/utils";
import { FileText, Download } from "lucide-react";

export default function DashboardDocuments() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.currentUser) return;
    const fetchDocuments = async () => {
      try {
        const q = query(collection(db, "documents"), where("user_id", "==", auth.currentUser?.uid));
        const snap = await getDocs(q);
        setDocuments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err: any) {
        setError(err.message || "Error fetching documents.");
      } finally {
        setLoading(false);
      }
    };
    fetchDocuments();
  }, []);

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading documents...</div>;
  if (error) return <div className="p-8 text-red-500 bg-red-500/10 rounded-2xl">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-2xl tracking-tight text-white">Secure Documents</h2>
      </div>
      
      <div className="bg-[#12141A] rounded-2xl border border-[#22252D] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#22252D]">
          <h3 className="text-xs uppercase font-semibold tracking-widest text-white">Files & Contracts</h3>
        </div>
        <div className="p-6">
          {documents.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-8 h-8 text-[#333] mx-auto mb-4" />
              <p className="text-[#888] text-sm">No documents available.</p>
              <p className="text-[#555] text-xs mt-2">Contracts, NDAs, and project files will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents.map(doc => (
                <div key={doc.id} className="p-4 border border-[#22252D] rounded-2xl bg-[#0A0B0E] flex items-start gap-4 hover:border-[#333] transition-colors group cursor-pointer" onClick={() => alert("Downloading document...")}>
                  <div className="w-10 h-10 rounded-xl bg-[#12141A] border border-[#22252D] flex items-center justify-center flex-shrink-0 group-hover:border-[#F27D26]/50 transition-colors">
                    <FileText className="w-5 h-5 text-[#888] group-hover:text-[#F27D26] transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">{doc.title}</h4>
                    <p className="text-xs text-[#555] uppercase tracking-widest mt-1">
                      {doc.created_at ? formatDate(doc.created_at.toDate()) : 'Recent'}
                    </p>
                  </div>
                  <button className="text-[#888] hover:text-[#F27D26] transition-colors" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
