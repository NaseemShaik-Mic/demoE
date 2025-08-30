import { useState, useEffect, DragEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Upload, X, Cpu, Sparkles, Link2, BookOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Iridescence from "./Iridescence"; // ✅ Background effect

// ----------------- Upload Section -----------------
const UploadSection = ({ files, setFiles }: { files: File[]; setFiles: React.Dispatch<React.SetStateAction<File[]>> }) => {
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const newFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <Card className="p-8 bg-muted/50 border-dashed border-2 border-muted-foreground/30">
      <div
        className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-muted-foreground/40 rounded-xl bg-background cursor-pointer hover:border-primary transition"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => document.getElementById("fileInput")?.click()}
      >
        <Upload className="w-12 h-12 text-primary mb-4" />
        <p className="text-lg font-medium text-foreground">Drag & drop files here</p>
        <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
        <input
          id="fileInput"
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,.jpg,.png,.mp4,.webm"
          className="hidden"
          onChange={handleFileInput}
        />
        <Button variant="default" size="sm" className="mt-2">
          Browse Files
        </Button>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="mt-6 space-y-3">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-muted shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Upload className="w-5 h-5 text-primary" />
                <span className="text-sm text-foreground">{file.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeFile(index)}>
                <X className="w-5 h-5 text-destructive" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

// ----------------- Links Section -----------------
const LinksSection = ({ links, setLinks }: { links: { title: string; url: string }[]; setLinks: React.Dispatch<React.SetStateAction<{ title: string; url: string }[]>> }) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("userLinks");
    if (saved) setLinks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("userLinks", JSON.stringify(links));
  }, [links]);

  const addLink = () => {
    if (title && url) {
      setLinks([...links, { title, url }]);
      setTitle("");
      setUrl("");
    }
  };

  return (
    <section className="py-20 bg-muted/20 relative z-10">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">User Submitted Links</h2>
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Input placeholder="Link Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input placeholder="Link URL" value={url} onChange={(e) => setUrl(e.target.value)} />
          <Button onClick={addLink}><Plus className="w-4 h-4 mr-1" /> Add</Button>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {links.map((link, index) => (
            <Card key={index} className="p-6 flex items-center gap-4">
              <Link2 className="w-6 h-6 text-primary" />
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-lg text-primary hover:underline">
                {link.title}
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------- Blogs Section -----------------
const BlogsSection = ({ blogs, setBlogs }: { blogs: { title: string; description: string }[]; setBlogs: React.Dispatch<React.SetStateAction<{ title: string; description: string }[]>> }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("userBlogs");
    if (saved) setBlogs(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("userBlogs", JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = () => {
    if (title && description) {
      setBlogs([...blogs, { title, description }]);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">User Submitted Blogs</h2>
        <div className="flex flex-col gap-4 mb-8">
          <Input placeholder="Blog Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Blog Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <Button onClick={addBlog}><Plus className="w-4 h-4 mr-1" /> Add Blog</Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <Card key={index} className="p-6">
              <BookOpen className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
              <p className="text-muted-foreground mb-4">{blog.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------- HomePage -----------------
const HomePage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [links, setLinks] = useState<{ title: string; url: string }[]>([]);
  const [blogs, setBlogs] = useState<{ title: string; description: string }[]>([]);
  const navigate = useNavigate();

  const processWithAI = async () => {
    const fd = new FormData();
    files.forEach((f) => fd.append("files", f));
    fd.append("links", JSON.stringify(links));
    fd.append("blogs", JSON.stringify(blogs));

    const res = await fetch("/api/process", { method: "POST", body: fd });
    const data = await res.json();

    // Save in localStorage and navigate
    localStorage.setItem("learningPath", JSON.stringify(data.learningPath || []));
    navigate("/learning-path");
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* 🔮 Background */}
      <div className="absolute inset-0 z-0">
        <Iridescence color={[0.8, 0.8, 0]} mouseReact={false} amplitude={0.1} speed={1.0} />
      </div>

      {/* Page Content */}
      <div className="relative z-10">
        {/* Visualization */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">AI Processing Visualization</h2>
            <p className="text-muted-foreground mb-12">Experience how our AI processes and adapts to your learning style.</p>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 flex flex-col items-center">
                <Cpu className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Smart Analysis</h3>
                <p className="text-muted-foreground">AI analyzes your uploaded content for personalized recommendations.</p>
              </Card>
              <Card className="p-8 flex flex-col items-center">
                <Sparkles className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Adaptive Learning</h3>
                <p className="text-muted-foreground">Our engine adapts lessons dynamically to match your progress.</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Upload Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-6">Upload Your Learning Content</h2>
            <p className="text-muted-foreground text-center mb-10">Upload multiple files (PDF, docs, videos) and let AI process them.</p>
            <UploadSection files={files} setFiles={setFiles} />
          </div>
        </section>

        {/* Links Section */}
        <LinksSection links={links} setLinks={setLinks} />

        {/* Blogs Section */}
        <BlogsSection blogs={blogs} setBlogs={setBlogs} />

        {/* Process Button */}
        <div className="text-center py-10">
          <Button onClick={processWithAI} className="px-6 py-3 text-lg">
            Generate Learning Path
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
