import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Upload, FileText, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/teacher/upload-notes")({ component: UploadNotes });

const recent = [
  { t: "Neural Networks — Lecture 4.pdf", s: "AI & ML", size: "2.4 MB", d: "Today" },
  { t: "Normalization Forms.pdf", s: "Database Systems", size: "1.1 MB", d: "Yesterday" },
  { t: "React Hooks Deep Dive.pdf", s: "Web Development", size: "3.8 MB", d: "Jun 17" },
];

function UploadNotes() {
  const [drag, setDrag] = useState(false);
  return (
    <AppLayout variant="teacher">
      <PageHeader title="Upload Notes 📚" subtitle="Share study materials with your students" />

      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2">
          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); toast.success("File uploaded!"); }}
            className={`rounded-2xl border-2 border-dashed p-12 text-center transition ${
              drag ? "border-[var(--neon-purple)] bg-[oklch(0.7_0.24_295/8%)]" : "border-white/15"
            }`}
          >
            <div className="h-16 w-16 mx-auto rounded-2xl btn-gradient grid place-items-center mb-4">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-semibold text-lg">Drop your files here</h3>
            <p className="text-sm text-muted-foreground mt-1">or click to browse — PDF, DOCX, PPTX up to 50MB</p>
            <GradientButton className="mt-5" onClick={() => toast.success("Picker opened")}>
              Choose Files
            </GradientButton>
          </div>

          <div className="grid md:grid-cols-2 gap-3 mt-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Subject</label>
              <select className="w-full mt-1 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-sm">
                <option>AI & ML</option><option>Database Systems</option><option>Web Development</option><option>Data Structures</option>
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Visibility</label>
              <select className="w-full mt-1 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-sm">
                <option>All students</option><option>Specific batch</option><option>Private</option>
              </select>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3">Upload Tips</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>• Use descriptive filenames</li>
            <li>• Add a subject tag</li>
            <li>• Compress large files</li>
            <li>• Preview before publishing</li>
          </ul>
          <div className="mt-6 p-4 rounded-2xl bg-[oklch(0.72_0.2_240/12%)] border border-[oklch(0.72_0.2_240/30%)]">
            <p className="text-xs font-semibold text-[var(--neon-blue)]">Storage</p>
            <p className="text-2xl font-bold mt-1">12.4<span className="text-sm font-normal text-muted-foreground"> / 50 GB</span></p>
            <div className="h-1.5 rounded-full bg-white/10 mt-2 overflow-hidden">
              <div className="h-full btn-gradient" style={{ width: "25%" }} />
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="mt-4">
        <h3 className="font-semibold mb-4">Recent Uploads</h3>
        <div className="space-y-2">
          {recent.map((r, i) => (
            <div key={i} className="glass rounded-xl p-3 flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-[oklch(0.7_0.24_295/20%)] grid place-items-center flex-shrink-0">
                <FileText className="h-5 w-5 text-[var(--neon-purple)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{r.t}</p>
                <p className="text-xs text-muted-foreground">{r.s} • {r.size} • {r.d}</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-white/5"><Eye className="h-4 w-4" /></button>
              <button className="p-2 rounded-lg hover:bg-white/5 text-[var(--neon-pink)]"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}
