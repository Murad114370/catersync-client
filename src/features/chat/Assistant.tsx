"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";

type Message = { role: "user" | "model"; text: string };

const linkify = (text: string) =>
  text.split(/(\/packages\/[a-f0-9]{24})/g).map((part, i) =>
    i % 2 ? <Link key={i} href={part} className="font-semibold underline">View package</Link> : part,
  );

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() || loading) return;
    const next: Message[] = [...messages, { role: "user", text: text.trim() }];
    setMessages(next);
    setText("");
    setError("");
    setLoading(true);
    try {
      const recent = next.slice(-11).map((m) => ({ ...m, text: m.text.slice(0, 3000) }));
      const { reply } = await api<{ reply: string }>("/api/ai/chat", { method: "POST", body: JSON.stringify({ messages: recent }) });
      setMessages([...next, { role: "model", text: reply }]);
    } catch (err) {
      setMessages(messages);
      setText(next.at(-1)!.text);
      setError((err as Error).message);
    }
    setLoading(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3">
      {open && (
        <section className="flex h-[28rem] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-2xl border border-border bg-card shadow-xl">
          <h2 className="rounded-t-2xl bg-primary p-3 text-lg text-primary-foreground">CaterSync Assistant</h2>
          <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {messages.length === 0 && <p className="text-muted-foreground">Try: Birthday party for 80 guests, budget 40,000 BDT.</p>}
            {messages.map((m, i) => (
              <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-xl p-3 ${m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"}`}>
                {linkify(m.text)}
              </p>
            ))}
            {loading && <p className="animate-pulse">Thinking...</p>}
            {error && <p className="text-destructive">{error}</p>}
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Ask about packages" className="min-w-0 flex-1 rounded-lg border border-input bg-card px-3 py-2" />
            <button disabled={loading} className="rounded-lg px-4 disabled:opacity-60">Send</button>
          </form>
        </section>
      )}
      <button onClick={() => setOpen(!open)} className="rounded-full px-5 py-3 font-semibold shadow-lg">
        {open ? "Close" : "Ask Assistant"}
      </button>
    </div>
  );
}