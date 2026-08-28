import React, { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

export default function DashboardSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState({
    name: "",
    company: "",
    phone: "",
    gstin: ""
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth.currentUser) return;
      try {
        setProfile(prev => ({ ...prev, name: auth.currentUser!.displayName || "" }));
        
        const docRef = doc(db, "users", auth.currentUser.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          setProfile(prev => ({
            ...prev,
            company: data.company || "",
            phone: data.phone || "",
            gstin: data.gstin || "",
          }));
        }
      } catch (err: any) {
        setError(err.message || "Error fetching profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setSaving(true);
    setSuccess(false);
    setError("");
    
    try {
      if (profile.name !== auth.currentUser.displayName) {
        await updateProfile(auth.currentUser, { displayName: profile.name });
      }
      
      const docRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(docRef, {
        name: profile.name,
        company: profile.company,
        phone: profile.phone,
        gstin: profile.gstin
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      console.error("Error updating profile:", err);
      setError(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading settings...</div>;

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl tracking-tight text-white">Settings</h2>
      
      <div className="bg-[#12141A] rounded-2xl border border-[#22252D] overflow-hidden max-w-2xl">
        <div className="px-6 py-4 border-b border-[#22252D]">
          <h3 className="text-xs uppercase font-semibold tracking-widest text-white">Profile Information</h3>
        </div>
        <div className="p-6">
          {error && <div className="p-4 mb-4 text-red-500 bg-red-500/10 rounded-2xl text-sm">{error}</div>}
          {success && <div className="p-4 mb-4 text-green-500 bg-green-900/20 border border-green-500/50 rounded-2xl text-sm">Profile updated successfully.</div>}
          
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888] mb-1">Email</label>
              <input disabled value={auth.currentUser?.email || ""} type="text" className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-[#555] cursor-not-allowed" />
              <p className="text-xs text-[#555] mt-1">Email cannot be changed.</p>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888] mb-1">Full Name</label>
              <input value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} type="text" className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888] mb-1">Company</label>
              <input value={profile.company} onChange={(e) => setProfile({...profile, company: e.target.value})} type="text" className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888] mb-1">Phone</label>
              <input value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} type="text" className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888] mb-1">GSTIN</label>
              <input value={profile.gstin} onChange={(e) => setProfile({...profile, gstin: e.target.value})} type="text" className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6] uppercase" />
            </div>
            
            <div className="pt-4">
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
