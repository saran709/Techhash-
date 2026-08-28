import React, { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LifeBuoy } from "lucide-react";

export default function DashboardSupport() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchTickets = async () => {
    if (!auth.currentUser) return;
    try {
      const q = query(collection(db, "support_tickets"), where("user_id", "==", auth.currentUser.uid));
      const snap = await getDocs(q);
      setTickets(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err: any) {
      setError(err.message || "Failed to fetch support tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setSubmitting(true);
    setError("");
    
    try {
      await addDoc(collection(db, "support_tickets"), {
        user_id: auth.currentUser.uid,
        user_email: auth.currentUser.email,
        subject,
        message,
        status: "open",
        created_at: serverTimestamp()
      });
      setSubject("");
      setMessage("");
      setShowForm(false);
      fetchTickets();
      alert("Ticket submitted successfully. Our team will contact you shortly.");
    } catch (err: any) {
      console.error("Error submitting ticket:", err);
      setError(err.message || "Failed to submit ticket.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading support tickets...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-2xl tracking-tight text-white">Support</h2>
        <Button onClick={() => setShowForm(!showForm)} variant={showForm ? "outline" : "default"} size="sm">
          {showForm ? "Cancel" : "New Ticket"}
        </Button>
      </div>
      
      {error && <div className="p-4 text-red-500 bg-red-500/10 rounded-lg">{error}</div>}

      {showForm && (
        <div className="bg-[#111] rounded-lg border border-[#222] p-6 mb-6">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-white mb-4">Create New Ticket</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[#888] mb-1">Subject</label>
              <input required value={subject} onChange={(e) => setSubject(e.target.value)} type="text" className="w-full h-10 px-3 rounded-sm border border-[#333] bg-[#0a0a0a] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]" placeholder="Issue subject" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[#888] mb-1">Message</label>
              <textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="w-full p-3 rounded-sm border border-[#333] bg-[#0a0a0a] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]" placeholder="Describe your issue..." />
            </div>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Ticket"}
            </Button>
          </form>
        </div>
      )}

      <div className="bg-[#111] rounded-lg border border-[#222] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-white">Your Tickets</h3>
        </div>
        <div className="p-6">
          {tickets.length === 0 ? (
            <div className="text-center py-12">
              <LifeBuoy className="w-8 h-8 text-[#333] mx-auto mb-4" />
              <p className="text-[#888] text-sm">No support tickets found.</p>
              <p className="text-[#555] text-xs mt-2">Need help? Create a new ticket and we'll be right with you.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tickets.map(ticket => (
                <div key={ticket.id} className="p-4 border border-[#222] rounded-lg bg-[#0a0a0a]">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white text-sm">{ticket.subject}</h4>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-widest bg-[#0a0a0a] border ${ticket.status === 'open' ? 'border-[#F27D26]/50 text-[#F27D26]' : 'border-neutral-500/50 text-neutral-400'}`}>
                      {ticket.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#888] line-clamp-2 mb-3">{ticket.message}</p>
                  <p className="text-[10px] uppercase font-bold text-[#555]">
                    {ticket.created_at ? formatDate(ticket.created_at.toDate()) : 'Just now'} • Ticket #{ticket.id.slice(0,8).toUpperCase()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
