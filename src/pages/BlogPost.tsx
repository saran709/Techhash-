import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatDate } from "@/lib/utils";
import { Helmet } from "react-helmet-async";

export default function BlogPost() {
  const { postId } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const docRef = doc(db, "blog_posts", postId || "");
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setPost({ id: snap.id, ...snap.data() });
        }
      } catch (error) {
        console.error("Error fetching post", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [postId]);

  if (loading) return <div className="min-h-screen bg-[#0A0B0E] flex items-center justify-center text-[#888]">Loading post...</div>;
  if (!post) return <div className="min-h-screen bg-[#0A0B0E] flex items-center justify-center text-[#888]">Post not found.</div>;

  return (
    <div className="pt-12 pb-12 bg-[#0A0B0E] min-h-[calc(100vh-80px)]">
      <Helmet>
        <title>{post.title} - TrustHash Blog</title>
        <meta name="description" content={post.content.substring(0, 150) + "..."} />
      </Helmet>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="text-xs uppercase font-semibold text-[#3B82F6] hover:underline mb-8 inline-block">
          &larr; Back to Blog
        </Link>
        
        <header className="mb-8 border-b border-[#22252D] pb-8">
          <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest mb-4">
            <span className="text-[#3B82F6]">{post.category || 'General'}</span>
            <span className="text-[#555]">•</span>
            <span className="text-[#888]">{post.created_at ? formatDate(post.created_at.toDate()) : ''}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl tracking-tight text-white mb-6 leading-tight">
            {post.title}
          </h1>
          {post.author && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#12141A] border border-[#22252D] flex items-center justify-center text-white text-xs">
                {post.author.charAt(0)}
              </div>
              <span className="text-sm font-bold text-[#e5e5e5]">{post.author}</span>
            </div>
          )}
        </header>

        <div className="prose prose-invert prose-blue max-w-none">
          {post.content.split('\n').map((paragraph: string, idx: number) => (
            paragraph.trim() ? <p key={idx} className="text-[#888] mb-6 leading-relaxed text-lg">{paragraph}</p> : null
          ))}
        </div>
      </div>
    </div>
  );
}
