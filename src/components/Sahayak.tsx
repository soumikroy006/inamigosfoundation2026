import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

const SUGGESTIONS = [
  "Tell me about InAmigos Foundation",
  "What is Project Bachpanshala?",
  "How can I donate?",
  "How do I become a volunteer?",
];

export function Sahayak() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;
    sendMessage({ text });
    setInput("");
  };

  const sendSuggestion = (text: string) => {
    if (isLoading) return;
    sendMessage({ text });
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-2 rounded-full bg-gradient-warm px-5 py-3.5 text-primary-foreground shadow-warm animate-pulse-glow"
          aria-label="Chat with Sahayak"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline font-semibold">Ask Sahayak</span>
          <Sparkles className="h-4 w-4 opacity-80 group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {open && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex justify-end p-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:p-0 animate-fade-up">
          <div className="flex h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl bg-card shadow-warm sm:h-[600px] sm:w-[400px] sm:rounded-3xl border border-border">
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-warm px-4 py-3 text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl">🙏</div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-leaf border-2 border-white" />
                </div>
                <div className="leading-tight">
                  <div className="font-display text-lg font-bold">Sahayak</div>
                  <div className="text-[11px] opacity-90">Your Indian pal at IAF · Online</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-2 hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto bg-gradient-to-b from-muted/40 to-background px-4 py-4 space-y-3">
              {messages.length === 0 && (
                <div className="space-y-3 animate-fade-in">
                  <div className="rounded-2xl rounded-tl-sm bg-card border border-border p-3 shadow-soft">
                    <p className="text-sm">
                      <span className="font-semibold text-primary">Namaste! 🙏</span> Main Sahayak hoon — your friendly guide to <strong>InAmigos Foundation</strong>. Pucho mujhse anything about our projects, donations, internships ya volunteering!
                    </p>
                  </div>
                  <div className="grid gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendSuggestion(s)}
                        className="rounded-full border border-primary/30 bg-primary/5 px-3 py-2 text-left text-xs font-medium text-primary hover:bg-primary/10 transition-colors"
                      >
                        ✨ {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-soft ${
                      m.role === "user"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm bg-card border border-border text-foreground"
                    }`}
                  >
                    {m.parts.map((p, i) =>
                      p.type === "text" ? (
                        <div key={i} className="prose prose-sm max-w-none prose-p:my-1.5 prose-ul:my-1.5 prose-strong:text-current prose-headings:text-current">
                          <ReactMarkdown>{p.text}</ReactMarkdown>
                        </div>
                      ) : null,
                    )}
                  </div>
                </div>
              ))}

              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-card border border-border px-4 py-3 shadow-soft">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "150ms" }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="border-t border-border bg-card p-3">
              <div className="flex items-center gap-2 rounded-full border border-border bg-background pl-4 pr-1 py-1 focus-within:border-primary transition-colors">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message…"
                  disabled={isLoading}
                  className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-warm text-primary-foreground shadow-soft disabled:opacity-40"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-center text-[10px] text-muted-foreground">Powered by Lovable AI · सहायक is here to help 💛</p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
