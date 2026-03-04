import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  Code2,
  Copy,
  Eye,
  FileText,
  FolderOpen,
  Globe,
  Plus,
  Smartphone,
  Trash2,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { getScopedStorage } from "../hooks/useUserStorage";

interface Project {
  id: string;
  name: string;
  type: "website" | "clone" | "app" | "saas";
  description: string;
  code: string;
  createdAt: Date;
  techStack: string;
}

const PROJECTS_KEY = "ai-cto-projects";

const TYPE_CONFIG = {
  website: {
    label: "Website",
    icon: Globe,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  clone: {
    label: "Clone",
    icon: Copy,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  app: {
    label: "App",
    icon: Smartphone,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  saas: {
    label: "SaaS",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
};

export default function ProjectsPage() {
  const { identity } = useInternetIdentity();
  const principalStr = identity?.getPrincipal().toString() ?? "anonymous";
  const storage = getScopedStorage(principalStr);

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = storage.load<Project[]>(PROJECTS_KEY, []);
    return saved.map((p) => ({ ...p, createdAt: new Date(p.createdAt) }));
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const navigate = useNavigate();

  const saveProjects = (updated: Project[]) => {
    storage.save(PROJECTS_KEY, updated);
  };

  const handleDelete = (project: Project) => {
    const updated = projects.filter((p) => p.id !== project.id);
    setProjects(updated);
    saveProjects(updated);
    setDeleteTarget(null);
    toast.success(`"${project.name}" deleted`);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
            <FolderOpen className="h-5 w-5 text-pink-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold">My Projects</h1>
            <p className="text-sm text-muted-foreground">
              {projects.length} projects saved
            </p>
          </div>
        </div>
        <Button
          onClick={() => navigate({ to: "/website-builder" })}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
        >
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div
          data-ocid="projects.empty_state"
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center"
        >
          <div className="h-14 w-14 rounded-2xl bg-muted/60 flex items-center justify-center mb-4">
            <FolderOpen className="h-7 w-7 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold mb-2">No projects yet</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-xs">
            Start building with the Website Builder, App Builder, or SaaS
            Generator.
          </p>
          <Button
            onClick={() => navigate({ to: "/website-builder" })}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Create Your First Project
          </Button>
        </div>
      ) : (
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
        >
          <AnimatePresence>
            {projects.map((project, idx) => {
              const config = TYPE_CONFIG[project.type];
              const Icon = config.icon;

              return (
                <motion.div
                  key={project.id}
                  data-ocid={`projects.item.${idx + 1}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`group rounded-xl border ${config.border} bg-card p-5 hover:shadow-card-glow transition-all duration-300`}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`h-9 w-9 rounded-lg ${config.bg} flex items-center justify-center shrink-0`}
                    >
                      <Icon
                        className={`h-4.5 w-4.5 ${config.color}`}
                        style={{ height: "18px", width: "18px" }}
                      />
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs ${config.color} border-current/40`}
                    >
                      {config.label}
                    </Badge>
                  </div>

                  {/* Card Content */}
                  <h3 className="font-semibold text-sm mb-1.5 line-clamp-1">
                    {project.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <Code2 className="h-3 w-3" />
                    <span className="truncate">{project.techStack}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {project.createdAt.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 gap-1.5 text-xs h-8 border-border/60 hover:bg-primary/10 hover:text-primary hover:border-primary/30"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Eye className="h-3 w-3" />
                      View Code
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0 border-border/60 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                      onClick={() => setDeleteTarget(project)}
                      data-ocid={`projects.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Code View Dialog */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              {selectedProject?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto">
            <div className="rounded-lg border border-border overflow-hidden">
              <div className="px-4 py-2.5 bg-muted/40 border-b border-border">
                <span className="text-xs font-mono text-muted-foreground">
                  {selectedProject?.techStack}
                </span>
              </div>
              <pre className="p-4 overflow-x-auto scrollbar-thin">
                <code className="code-block text-xs text-foreground/90 whitespace-pre">
                  {selectedProject?.code}
                </code>
              </pre>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete project?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete &quot;{deleteTarget?.name}&quot;.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="projects.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && handleDelete(deleteTarget)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="projects.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <footer className="text-center py-2">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
