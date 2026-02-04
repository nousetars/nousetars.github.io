import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Github, Rss, MessageSquare, Heart, Share2 } from "lucide-react";

export default function NousEtArsEtc() {
  const [posts] = useState([
    {
      id: 1,
      title: "Designing With Constraints",
      excerpt: "How limitations shape better creative outcomes.",
      date: "Jan 12, 2026"
    },
    {
      id: 2,
      title: "From Sketch to Prototype",
      excerpt: "Turning raw ideas into tangible creative tools.",
      date: "Dec 28, 2025"
    }
  ]);

  const [projects] = useState([
    {
      id: 1,
      name: "Modular Desk System",
      description: "An open-source flat-pack desk built for small creative spaces.",
      tags: ["Hardware", "Open Design"]
    },
    {
      id: 2,
      name: "Creative Prompt Generator",
      description: "A lightweight tool that helps artists break creative block.",
      tags: ["Software", "Inspiration"]
    }
  ]);

  const [feed] = useState([
    {
      id: 1,
      user: "Ava",
      content: "Just built the Modular Desk System — love how adaptable it is!",
      likes: 14
    },
    {
      id: 2,
      user: "Leo",
      content: "Using the Prompt Generator daily. Surprisingly powerful.",
      likes: 9
    }
  ]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6 md:p-12">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Nous Et Ars Etc</h1>
        <p className="text-lg mt-2 text-zinc-600 max-w-2xl">
          A creative products studio exploring the intersection of art, tools, and open collaboration.
        </p>
      </motion.header>

      <Tabs defaultValue="blog" className="space-y-6">
        <TabsList className="grid grid-cols-3 max-w-md">
          <TabsTrigger value="blog"><Rss className="w-4 h-4 mr-2"/>Blog</TabsTrigger>
          <TabsTrigger value="projects"><Github className="w-4 h-4 mr-2"/>Projects</TabsTrigger>
          <TabsTrigger value="community"><MessageSquare className="w-4 h-4 mr-2"/>Community</TabsTrigger>
        </TabsList>

        {/* BLOG SECTION */}
        <TabsContent value="blog" className="grid md:grid-cols-2 gap-6">
          {posts.map(post => (
            <Card key={post.id} className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">{post.title}</CardTitle>
                <p className="text-sm text-zinc-500">{post.date}</p>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-700">{post.excerpt}</p>
                <Button variant="link" className="mt-2 px-0">Read more →</Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* PROJECTS SECTION */}
        <TabsContent value="projects" className="grid md:grid-cols-2 gap-6">
          {projects.map(project => (
            <Card key={project.id} className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">{project.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-700 mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs bg-zinc-200 px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <Button className="w-full">View Repository</Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* COMMUNITY SECTION */}
        <TabsContent value="community" className="space-y-6">
          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle>Share an Update</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Your name" />
              <Textarea placeholder="What are you working on?" />
              <Button className="w-full">Post</Button>
            </CardContent>
          </Card>

          {feed.map(item => (
            <Card key={item.id} className="rounded-2xl shadow-sm">
              <CardContent className="pt-6">
                <p className="font-semibold">{item.user}</p>
                <p className="text-zinc-700 my-2">{item.content}</p>
                <div className="flex gap-4 text-sm text-zinc-500">
                  <span className="flex items-center gap-1"><Heart className="w-4 h-4"/> {item.likes}</span>
                  <span className="flex items-center gap-1"><MessageSquare className="w-4 h-4"/> Comment</span>
                  <span className="flex items-center gap-1"><Share2 className="w-4 h-4"/> Share</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      <footer className="mt-16 text-sm text-zinc-500">
        © 2026 Nous Et Ars Etc — Built for open creative collaboration.
      </footer>
    </div>
  );
}
