import { useEffect, useState } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, FolderGit2 } from "lucide-react";

function ProjectList() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.currentUser) return;
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, "projects"), where("user_id", "==", auth.currentUser?.uid));
        const snap = await getDocs(q);
        setProjects(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err: any) {
        setError(err.message || "Error fetching projects.");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading projects...</div>;
  if (error) return <div className="p-8 text-red-500 bg-red-500/10 rounded-lg">{error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-2xl tracking-tight text-white">My Projects</h2>
      </div>
      
      <div className="bg-[#111] rounded-lg border border-[#222] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-white">Active Projects</h3>
        </div>
        <div className="p-6">
          {projects.length === 0 ? (
            <div className="text-center py-12">
              <FolderGit2 className="w-8 h-8 text-[#333] mx-auto mb-4" />
              <p className="text-[#888] text-sm">No active projects found.</p>
              <p className="text-[#555] text-xs mt-2">Projects appear here once provisioned by our team.</p>
              <Button asChild variant="outline" className="mt-6">
                <Link to="/dashboard/support">Contact Support</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map(project => (
                <Link key={project.id} to={`/dashboard/projects/${project.id}`} className="block group">
                  <div className="p-5 border border-[#222] rounded-lg bg-[#0a0a0a] group-hover:border-[#F27D26]/50 transition-colors h-full flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white group-hover:text-[#F27D26] transition-colors">{project.name}</h4>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-widest bg-[#111] border border-[#F27D26]/50 text-[#F27D26]">
                        {project.status || 'Provisioning'}
                      </span>
                    </div>
                    <p className="text-xs text-[#888] mb-6 flex-1 line-clamp-2">{project.description}</p>
                    <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-[#555]">
                      <span>Created: {project.created_at ? formatDate(project.created_at.toDate()) : 'Recent'}</span>
                      <span className="text-[#F27D26] opacity-0 group-hover:opacity-100 transition-opacity">View Details &rarr;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.currentUser || !id) return;
    const fetchProject = async () => {
      try {
        const docRef = doc(db, "projects", id);
        const snap = await getDoc(docRef);
        
        if (!snap.exists()) {
          setError("Project not found.");
          return;
        }
        
        const data = snap.data();
        // Client-side guard (Firestore rules also protect this)
        if (data.user_id !== auth.currentUser?.uid) {
          setError("You do not have permission to view this project.");
          return;
        }
        
        setProject({ id: snap.id, ...data });
      } catch (err: any) {
        setError(err.message || "Failed to load project details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading project details...</div>;
  
  if (error || !project) {
    return (
      <div className="space-y-6">
        <Button variant="outline" size="sm" onClick={() => navigate("/dashboard/projects")}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
        </Button>
        <div className="p-8 text-red-500 bg-red-500/10 rounded-lg">{error || "Project not found"}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button variant="outline" size="sm" onClick={() => navigate("/dashboard/projects")} className="mb-2">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
      </Button>

      <div className="bg-[#111] rounded-lg border border-[#222] overflow-hidden">
        <div className="px-6 py-6 border-b border-[#222] flex justify-between items-start">
          <div>
            <h2 className="font-serif text-2xl tracking-tight text-white mb-2">{project.name}</h2>
            <p className="text-[#888] text-sm">{project.description}</p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest bg-[#0a0a0a] border border-[#F27D26]/50 text-[#F27D26]">
            {project.status || 'Provisioning'}
          </span>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-[10px] uppercase font-bold tracking-widest text-[#555] mb-2">Project Details</h3>
              <div className="space-y-3 bg-[#0a0a0a] p-4 rounded-sm border border-[#222]">
                <div className="flex justify-between">
                  <span className="text-xs text-[#888]">Created</span>
                  <span className="text-xs font-mono text-white">{project.created_at ? formatDate(project.created_at.toDate()) : 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-[#888]">Type</span>
                  <span className="text-xs font-mono text-white">{project.type || 'Custom App'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-[#888]">Repository</span>
                  <span className="text-xs font-mono text-white">Private Github</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-[10px] uppercase font-bold tracking-widest text-[#555] mb-2">Environments</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 border border-[#222] rounded-sm bg-[#0a0a0a]">
                  <div>
                    <p className="text-xs font-bold text-white mb-1">Production</p>
                    <p className="text-[10px] text-[#888] font-mono">{project.production_url || 'Pending deployment'}</p>
                  </div>
                  {project.production_url && (
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.production_url} target="_blank" rel="noreferrer">
                        <ExternalLink className="w-3 h-3 mr-2" /> Visit
                      </a>
                    </Button>
                  )}
                </div>
                
                <div className="flex justify-between items-center p-3 border border-[#222] rounded-sm bg-[#0a0a0a]">
                  <div>
                    <p className="text-xs font-bold text-white mb-1">Staging</p>
                    <p className="text-[10px] text-[#888] font-mono">{project.staging_url || 'Pending deployment'}</p>
                  </div>
                  {project.staging_url && (
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.staging_url} target="_blank" rel="noreferrer">
                        <ExternalLink className="w-3 h-3 mr-2" /> Visit
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardProjects() {
  return (
    <Routes>
      <Route path="/" element={<ProjectList />} />
      <Route path="/:id" element={<ProjectDetail />} />
    </Routes>
  );
}
