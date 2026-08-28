import { Link } from "react-router";
import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatDate } from "@/lib/utils";
import { Helmet } from "react-helmet-async";

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, "blog_posts"), where("published", "==", true), orderBy("created_at", "desc"));
        const snap = await getDocs(q);
        setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching blog posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="pt-12 pb-12 bg-[#0A0B0E] min-h-[calc(100vh-80px)]">
      <Helmet>
        <title>Insights & News - TrustHash Solutions</title>
        <meta name="description" content="Read our latest insights, case studies, and engineering updates on Blockchain, AI, and enterprise software." />
      </Helmet>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">Insights & Updates</h1>
          <p className="mt-4 text-sm sm:text-lg text-[#888]">News, engineering deep-dives, and updates from TrustHash.</p>
        </div>

        {loading ? (
          <div className="text-center text-[#888] py-12">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="text-center text-[#888] py-12">No posts published yet. Check back soon!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group bg-[#12141A] border border-[#22252D] hover:border-[#333] rounded-3xl overflow-hidden transition-all flex flex-col">
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-center mb-4 text-[10px] uppercase font-bold tracking-widest text-[#3B82F6]">
                    <span>{post.category || 'General'}</span>
                    <span className="text-[#555]">{post.created_at ? formatDate(post.created_at.toDate()) : ''}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#3B82F6] transition-colors">{post.title}</h3>
                  <p className="text-[#888] text-sm line-clamp-3 mb-6 flex-1">{post.excerpt || post.content.substring(0, 150) + '...'}</p>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-white flex items-center mt-auto">
                    Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
