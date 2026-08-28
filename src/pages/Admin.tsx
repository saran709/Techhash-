import React, { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, limit, addDoc, serverTimestamp, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router";
import { formatDate, formatCurrency } from "@/lib/utils";
import { LayoutDashboard, Users, CreditCard, MessageSquare, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('leads');
  
  const [leads, setLeads] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  
  // Blog form state
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [blogForm, setBlogForm] = useState({ title: '', category: '', content: '', published: true });

  const fetchAdminData = async () => {
    try {
      const leadsQ = query(collection(db, "leads"), orderBy("created_at", "desc"), limit(50));
      const leadsSnap = await getDocs(leadsQ);
      setLeads(leadsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      const ordersQ = query(collection(db, "orders"), orderBy("start_date", "desc"), limit(50));
      const ordersSnap = await getDocs(ordersQ);
      setOrders(ordersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      const blogsQ = query(collection(db, "blog_posts"), orderBy("created_at", "desc"));
      const blogsSnap = await getDocs(blogsQ);
      setBlogPosts(blogsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      setIsAdmin(true);
    } catch (error) {
      console.error("Admin access denied:", error);
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkAccess = async () => {
      if (!auth.currentUser) {
        navigate("/login");
        return;
      }
      await fetchAdminData();
    };
    checkAccess();
  }, [navigate]);

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) return;
    
    try {
      await addDoc(collection(db, "blog_posts"), {
        ...blogForm,
        author: auth.currentUser?.displayName || "Admin",
        created_at: serverTimestamp(),
      });
      setShowBlogForm(false);
      setBlogForm({ title: '', category: '', content: '', published: true });
      fetchAdminData();
    } catch (error) {
      console.error("Error adding blog post", error);
      alert("Failed to add blog post. Ensure you have Content Admin role.");
    }
  };

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, "blog_posts", id), { published: !currentStatus });
      fetchAdminData();
    } catch (error) {
      console.error("Error updating post", error);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await deleteDoc(doc(db, "blog_posts", id));
      fetchAdminData();
    } catch (error) {
      console.error("Error deleting post", error);
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center text-[#888]">Verifying access...</div>;
  if (!isAdmin) return null;

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-[#0A0B0E]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0A0B0E] border-r border-[#22252D] hidden md:block flex-shrink-0">
        <div className="p-4 border-b border-[#22252D]">
          <h3 className="font-bold text-white text-sm uppercase tracking-widest">Admin Portal</h3>
        </div>
        <nav className="p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('leads')}
            className={`w-full flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${activeTab === 'leads' ? 'bg-[#12141A] border border-[#22252D] text-[#F27D26]' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`}
          >
            <MessageSquare className="mr-3 h-4 w-4" /> Leads
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${activeTab === 'orders' ? 'bg-[#12141A] border border-[#22252D] text-[#F27D26]' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`}
          >
            <CreditCard className="mr-3 h-4 w-4" /> Orders
          </button>
          <button 
            onClick={() => setActiveTab('cms')}
            className={`w-full flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${activeTab === 'cms' ? 'bg-[#12141A] border border-[#22252D] text-[#F27D26]' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`}
          >
            <PenTool className="mr-3 h-4 w-4" /> CMS / Blog
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-serif text-2xl tracking-tight text-white">
            {activeTab === 'leads' ? 'Incoming Leads' : activeTab === 'orders' ? 'All Orders' : 'Content Management'}
          </h2>
          {activeTab === 'cms' && (
            <Button onClick={() => setShowBlogForm(!showBlogForm)} variant={showBlogForm ? "outline" : "default"} size="sm">
              {showBlogForm ? "Cancel" : "New Post"}
            </Button>
          )}
        </div>
        
        {activeTab === 'cms' && showBlogForm && (
          <div className="bg-[#12141A] border border-[#22252D] p-6 rounded-2xl mb-8">
            <h3 className="text-white font-bold mb-4">Create Blog Post</h3>
            <form onSubmit={handleBlogSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-[#888] mb-1">Title</label>
                <input required value={blogForm.title} onChange={e => setBlogForm({...blogForm, title: e.target.value})} className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-[#888] mb-1">Category</label>
                <input value={blogForm.category} onChange={e => setBlogForm({...blogForm, category: e.target.value})} className="w-full h-10 px-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]" placeholder="e.g. Security, Web3, Announcements" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-[#888] mb-1">Content (Markdown supported in logic, raw text for now)</label>
                <textarea required value={blogForm.content} onChange={e => setBlogForm({...blogForm, content: e.target.value})} rows={8} className="w-full p-3 rounded-xl border border-[#22252D] bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#F27D26]" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={blogForm.published} onChange={e => setBlogForm({...blogForm, published: e.target.checked})} className="h-4 w-4" />
                <label className="text-sm text-white">Publish immediately</label>
              </div>
              <Button type="submit">Save Post</Button>
            </form>
          </div>
        )}

        <div className="bg-[#12141A] rounded-2xl border border-[#22252D] overflow-hidden">
          {activeTab === 'leads' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-6 py-4 font-normal">Name</th>
                    <th className="px-6 py-4 font-normal">Company / Email</th>
                    <th className="px-6 py-4 font-normal">Interest</th>
                    <th className="px-6 py-4 font-normal">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {leads.map(lead => (
                    <tr key={lead.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white">{lead.name}</td>
                      <td className="px-6 py-4">
                        <div className="text-white">{lead.company || '-'}</div>
                        <div className="text-xs text-[#555]">{lead.email}</div>
                      </td>
                      <td className="px-6 py-4 text-[#F27D26]">{lead.product_interest}</td>
                      <td className="px-6 py-4">{lead.created_at ? formatDate(lead.created_at.toDate()) : 'N/A'}</td>
                    </tr>
                  ))}
                  {leads.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-8 text-center">No leads found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-6 py-4 font-normal">Order ID</th>
                    <th className="px-6 py-4 font-normal">Product</th>
                    <th className="px-6 py-4 font-normal">Amount</th>
                    <th className="px-6 py-4 font-normal">Status</th>
                    <th className="px-6 py-4 font-normal">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs">{order.id.slice(0, 12)}</td>
                      <td className="px-6 py-4 font-bold text-white">{order.product_id}</td>
                      <td className="px-6 py-4 font-mono text-white">{formatCurrency(order.amount)}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border border-[#F27D26]/50 text-[#F27D26]">
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">{order.start_date ? formatDate(order.start_date.toDate()) : 'N/A'}</td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr><td colSpan={5} className="px-6 py-8 text-center">No orders found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
          
          {activeTab === 'cms' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-6 py-4 font-normal">Title</th>
                    <th className="px-6 py-4 font-normal">Category</th>
                    <th className="px-6 py-4 font-normal">Status</th>
                    <th className="px-6 py-4 font-normal">Date</th>
                    <th className="px-6 py-4 font-normal">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {blogPosts.map(post => (
                    <tr key={post.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white max-w-[200px] truncate">{post.title}</td>
                      <td className="px-6 py-4 text-white">{post.category}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border ${post.published ? 'border-[#F27D26]/50 text-[#F27D26]' : 'border-[#555] text-[#888]'}`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4">{post.created_at ? formatDate(post.created_at.toDate()) : 'N/A'}</td>
                      <td className="px-6 py-4 flex gap-3">
                        <button onClick={() => handleTogglePublish(post.id, post.published)} className="text-xs font-bold uppercase tracking-widest text-[#888] hover:text-white">
                          {post.published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button onClick={() => handleDeletePost(post.id)} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-400">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {blogPosts.length === 0 && (
                    <tr><td colSpan={5} className="px-6 py-8 text-center">No blog posts found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
