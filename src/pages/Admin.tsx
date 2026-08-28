import React, { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, limit, addDoc, serverTimestamp, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router";
import { formatDate, formatCurrency } from "@/lib/utils";
import { LayoutDashboard, Users, CreditCard, MessageSquare, PenTool, Package, Shield, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('leads');  
  const [leads, setLeads] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  
  // Blog form state
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [blogForm, setBlogForm] = useState({ title: '', category: '', content: '', published: true });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const fetchAdminData = async () => {
    try {
      const leadsQ = query(collection(db, "leads"), orderBy("created_at", "desc"), limit(50));
      const leadsSnap = await getDocs(leadsQ);
      setLeads(leadsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      const ordersQ = query(collection(db, "orders"), orderBy("created_at", "desc"), limit(50));
      const ordersSnap = await getDocs(ordersQ);
      setOrders(ordersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      const blogsQ = query(collection(db, "blog_posts"), orderBy("created_at", "desc"));
      const blogsSnap = await getDocs(blogsQ);
      setBlogPosts(blogsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      
      const productsQ = query(collection(db, "products"), orderBy("sort_order", "asc"));
      const productsSnap = await getDocs(productsQ);
      setProducts(productsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      try {
        const usersQ = query(collection(db, "users"), limit(50));
        const usersSnap = await getDocs(usersQ);
        setUsers(usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.warn("User fetch restricted", err);
      }

      try {
        const auditQ = query(collection(db, "audit_logs"), orderBy("created_at", "desc"), limit(50));
        const auditSnap = await getDocs(auditQ);
        setAuditLogs(auditSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.warn("Audit fetch restricted", err);
      }
      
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

  const logAdminAction = async (action: string, details: string) => {
    if (!auth.currentUser) return;
    try {
      await addDoc(collection(db, "audit_logs"), {
        action,
        details,
        user_id: auth.currentUser.uid,
        user_email: auth.currentUser.email,
        created_at: serverTimestamp()
      });
    } catch (e) {
      console.warn("Failed to log audit action", e);
    }
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");
    if (!blogForm.title || !blogForm.content) return;
    
    try {
      await addDoc(collection(db, "blog_posts"), {
        ...blogForm,
        author: auth.currentUser?.displayName || "Admin",
        created_at: serverTimestamp(),
      });
      setShowBlogForm(false);
      setBlogForm({ title: '', category: '', content: '', published: true });
      await logAdminAction("CREATE_BLOG", `Created blog post: ${blogForm.title}`);
      fetchAdminData();
      setFormSuccess("Blog post published successfully.");
      setTimeout(() => setFormSuccess(""), 5000);
    } catch (error: any) {
      console.error("Error adding blog post", error);
      setFormError(error.message || "Failed to add blog post. Ensure you have Content Admin role.");
    }
  };

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, "blog_posts", id), { published: !currentStatus });
      await logAdminAction("UPDATE_BLOG", `${!currentStatus ? 'Published' : 'Unpublished'} blog post ID: ${id}`);
      fetchAdminData();
    } catch (error) {
      console.error("Error updating post", error);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await deleteDoc(doc(db, "blog_posts", id));
      await logAdminAction("DELETE_BLOG", `Deleted blog post ID: ${id}`);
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
          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${activeTab === 'users' ? 'bg-[#12141A] border border-[#22252D] text-[#F27D26]' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`}
          >
            <Users className="mr-3 h-4 w-4" /> Users
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${activeTab === 'products' ? 'bg-[#12141A] border border-[#22252D] text-[#F27D26]' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`}
          >
            <Package className="mr-3 h-4 w-4" /> Products
          </button>
          <button 
            onClick={() => setActiveTab('audit_logs')}
            className={`w-full flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors ${activeTab === 'audit_logs' ? 'bg-[#12141A] border border-[#22252D] text-[#F27D26]' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`}
          >
            <Activity className="mr-3 h-4 w-4" /> Audit Log
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-serif text-2xl tracking-tight text-white">
            {activeTab === 'leads' ? 'Incoming Leads' : activeTab === 'orders' ? 'All Orders' : activeTab === 'cms' ? 'Content Management' : activeTab === 'users' ? 'Client Accounts' : activeTab === 'products' ? 'Products' : 'Audit Logs'}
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
            {formError && <div className="mb-4 p-4 text-red-500 bg-red-500/10 rounded-2xl text-sm font-medium border border-red-500/20">{formError}</div>}
            {formSuccess && <div className="mb-4 p-4 text-green-500 bg-green-500/10 rounded-2xl text-sm font-medium border border-green-500/20">{formSuccess}</div>}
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
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Name</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Company / Email</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Interest</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {leads.map(lead => (
                    <tr key={lead.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{lead.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-white">{lead.company || '-'}</div>
                        <div className="text-xs text-[#555]">{lead.email}</div>
                      </td>
                      <td className="px-6 py-4 text-[#F27D26] whitespace-nowrap">{lead.product_interest}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{lead.created_at ? formatDate(lead.created_at.toDate()) : 'N/A'}</td>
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
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Order ID</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Product</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Amount</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Status</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs whitespace-nowrap">{order.id.slice(0, 12)}</td>
                      <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{order.product_id}</td>
                      <td className="px-6 py-4 font-mono text-white whitespace-nowrap">{formatCurrency(order.amount)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border border-[#F27D26]/50 text-[#F27D26]">
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{order.start_date ? formatDate(order.start_date.toDate()) : 'N/A'}</td>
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
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Title</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Category</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Status</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Date</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {blogPosts.map(post => (
                    <tr key={post.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white max-w-[200px] truncate">{post.title}</td>
                      <td className="px-6 py-4 text-white whitespace-nowrap">{post.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border ${post.published ? 'border-[#F27D26]/50 text-[#F27D26]' : 'border-[#555] text-[#888]'}`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{post.created_at ? formatDate(post.created_at.toDate()) : 'N/A'}</td>
                      <td className="px-6 py-4 flex gap-3 whitespace-nowrap">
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
          
          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Name</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Email</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Role</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Company</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {users.map(user => (
                    <tr key={user.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{user.name || '-'}</td>
                      <td className="px-6 py-4 text-white whitespace-nowrap">{user.email || '-'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#0A0B0E] border ${user.role === 'System Administrator' ? 'border-red-500/50 text-red-500' : 'border-[#555] text-[#888]'}`}>
                          {user.role || 'Client'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{user.company || '-'}</td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-8 text-center">No users found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">ID / Name</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Price</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Type</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-bold text-white">{product.name}</div>
                        <div className="text-xs text-[#555]">{product.id}</div>
                      </td>
                      <td className="px-6 py-4 font-mono text-white whitespace-nowrap">{formatCurrency(product.price)}</td>
                      <td className="px-6 py-4 text-white whitespace-nowrap capitalize">{product.billing_type}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{product.category}</td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-8 text-center">No products found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'audit_logs' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#888]">
                <thead className="text-xs uppercase font-semibold tracking-widest text-[#555] border-b border-[#22252D]">
                  <tr>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Action</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">User</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Details</th>
                    <th className="px-6 py-4 font-normal whitespace-nowrap">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22252D]">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-[#22252D]/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{log.action}</td>
                      <td className="px-6 py-4 text-white whitespace-nowrap">{log.user_email || log.user_id}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{log.details}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{log.created_at ? formatDate(log.created_at.toDate()) : 'N/A'}</td>
                    </tr>
                  ))}
                  {auditLogs.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-8 text-center">No audit logs found.</td></tr>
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
