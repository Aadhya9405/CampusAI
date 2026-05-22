import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { Bot, Send, Mic, Sparkles, Plus, MessageSquare, User } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/ai-chat")({ component: AIChat });

type Msg = { role: "user" | "ai"; text: string };

const suggested = [
  "Summarize my OS lecture notes",
  "Generate a 4-week study plan for DBMS",
  "Quiz me on Linked Lists",
  "Explain transformers like I'm 5",
];

function AIChat() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hey Davis! I'm Campus AI. Ask me anything — from syllabus help to mock interviews." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const send = (txt: string) => {
    if (!txt.trim()) return;
    setMessages(m => [...m, { role: "user", text: txt }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role: "ai", text: "Great question! Here's a tailored answer for you — I've broken it into key points and added recent context from your syllabus." }]);
    }, 1200);
  };

  return (
    <AppLayout>
      <div className="grid lg:grid-cols-[280px_1fr] gap-4 h-[calc(100vh-8rem)]">
        {/* History */}
        <div className="glass rounded-2xl p-4 hidden lg:flex flex-col">
          <button className="btn-gradient rounded-xl py-2.5 text-sm font-medium flex items-center justify-center gap-2 mb-4">
            <Plus className="h-4 w-4"/> New chat
          </button>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 px-2">History</p>
          <div className="space-y-1 flex-1 overflow-y-auto scrollbar-hidden">
            {["OS — process scheduling","DBMS normalization","Resume feedback","Interview prep","Math derivatives"].map((t,i)=>(
              <div key={i} className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer text-sm ${i===0?'bg-white/10':'hover:bg-white/5 text-muted-foreground'}`}>
                <MessageSquare className="h-4 w-4 flex-shrink-0"/>
                <span className="truncate">{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="glass-strong rounded-2xl flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl btn-gradient grid place-items-center"><Bot className="h-4 w-4 text-white"/></div>
            <div>
              <p className="font-semibold text-sm">Campus AI</p>
              <p className="text-xs text-[var(--neon-cyan)] flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] animate-pulse"/> Online</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m,i)=>(
              <motion.div key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className={`flex gap-3 ${m.role==='user'?'flex-row-reverse':''}`}>
                <div className={`h-8 w-8 rounded-xl grid place-items-center flex-shrink-0 ${m.role==='ai'?'btn-gradient':'bg-white/10'}`}>
                  {m.role==='ai' ? <Bot className="h-4 w-4 text-white"/> : <User className="h-4 w-4"/>}
                </div>
                <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${m.role==='ai'?'glass':'bg-gradient-to-br from-[oklch(0.7_0.22_270/30%)] to-[oklch(0.72_0.2_240/20%)] border border-white/10'}`}>
                  <p className="text-sm">{m.text}</p>
                </div>
              </motion.div>
            ))}
            <AnimatePresence>
              {typing && (
                <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex gap-3">
                  <div className="h-8 w-8 rounded-xl btn-gradient grid place-items-center"><Bot className="h-4 w-4 text-white"/></div>
                  <div className="glass rounded-2xl px-4 py-3 flex gap-1.5">
                    {[0,1,2].map(i=>(
                      <motion.span key={i} animate={{y:[0,-5,0]}} transition={{duration:0.6,repeat:Infinity,delay:i*0.15}} className="h-1.5 w-1.5 rounded-full bg-[var(--neon-purple)]"/>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {messages.length<=1 && (
            <div className="px-5 pb-3 grid grid-cols-2 gap-2">
              {suggested.map((s,i)=>(
                <button key={i} onClick={()=>send(s)} className="text-left text-xs glass rounded-xl p-3 hover:bg-white/10 transition flex items-start gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--neon-cyan)] mt-0.5"/>
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="p-4 border-t border-white/10">
            <form onSubmit={(e)=>{e.preventDefault();send(input);}} className="flex items-center gap-2">
              <button type="button" className="p-3 rounded-xl glass hover:bg-white/10"><Mic className="h-4 w-4"/></button>
              <div className="flex-1 relative">
                <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Message Campus AI…"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"/>
              </div>
              <button type="submit" className="btn-gradient p-3 rounded-xl"><Send className="h-4 w-4"/></button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
