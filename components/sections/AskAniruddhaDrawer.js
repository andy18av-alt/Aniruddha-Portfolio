'use client'

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, ShieldAlert, Cpu, TrendingUp, Users, FolderGit2, Volume2, Square, ClipboardCheck, MessageSquareText, ArrowUpRight, Loader2 } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import { trackEvent, focusSource } from "./shared";
import { SOURCE_MAP } from "@/lib/sources";

// Turn [S:id] citation markers into numbered links the renderer shows as chips.
// A half-streamed marker at the end is hidden until it completes.
function prepareAnswer(content) {
  const order = [];
  // Hide a half-streamed marker at the very end, e.g. "[S:impact-8" or "[impact-8".
  let text = String(content || '').replace(/\s*\[(?:S:)?[a-z0-9,;:\s-]*$/i, '');
  // Accept [S:id], [id], and lists like [S:a, S:b]; leave real markdown links alone.
  text = text.replace(/\s*\[((?:S:\s*)?[a-z0-9-]+(?:\s*[,;]\s*(?:S:\s*)?[a-z0-9-]+)*)\](?!\()/gi, (whole, inner) => {
    const ids = inner.split(/[,;]/).map((x) => x.trim().replace(/^S:\s*/i, '').trim()).filter((id) => SOURCE_MAP[id]);
    if (!ids.length) return whole;
    return ids.map((id) => {
      let n = order.indexOf(id);
      if (n < 0) { order.push(id); n = order.length - 1; }
      return ` [${n + 1}](#cite-${id})`;
    }).join('');
  });
  // Keep the site's own term even when the model rewords it ("Gross-by-Net").
  text = text.replace(/Gross[\s-]+(?:by|of|and)[\s-]+Net/gi, 'Gross-to-Net');
  // Put sentence punctuation before the citation chips, so a lone "." never wraps onto the next line.
  text = text.replace(/((?: \[\d+\]\(#cite-[a-z0-9-]+\))+)([.,;:!?])/gi, '$2$1');
  return { text, order };
}

const plainText = (content) => prepareAnswer(content).text.replace(/\s*\[\d+\]\(#cite-[^)]+\)/g, '');

const MATCH_STYLES = {
  'Direct': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  'Transferable': 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  'Not documented': 'border-white/15 bg-white/[0.04] text-neutral-400',
};

// =============== Job-description fit check ===============
function FitCheck() {
  const [jd, setJd] = useState("");
  const [state, setState] = useState({ status: 'idle', error: '', data: null });

  const run = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;
    setState({ status: 'loading', error: '', data: null });
    trackEvent('fit_check_run');
    try {
      const res = await fetch('/api/fit-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jd }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'The check could not be completed. Please try again.');
      setState({ status: 'done', error: '', data });
    } catch (err) {
      setState({ status: 'error', error: err.message, data: null });
    }
  };

  const data = state.data;

  return (
    <div className="flex-1 overflow-y-auto scroll-dark p-6 space-y-6">
      <div>
        <div className="text-[13.5px] text-white font-medium">Check fit against a job description</div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-neutral-400">
          Paste a job description. Each requirement is matched to Aniruddha&apos;s documented record as Direct, Transferable or Not documented, with a link to the proof. Nothing is invented: &ldquo;Not documented&rdquo; means this portfolio doesn&apos;t show it.
        </p>
      </div>

      <form onSubmit={run} className="space-y-3">
        <label htmlFor="fit-jd" className="sr-only">Job description</label>
        <textarea
          id="fit-jd"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          rows={8}
          maxLength={8000}
          placeholder="Paste the job description here…"
          className="w-full resize-y rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3 text-[13px] leading-relaxed text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-colors"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] text-neutral-500 tabular-nums">{jd.length.toLocaleString('en-IN')} / 8,000</span>
          <button
            type="submit"
            disabled={jd.trim().length < 150 || state.status === 'loading'}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-[12.5px] font-medium hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-40 transition"
          >
            {state.status === 'loading' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ClipboardCheck className="w-3.5 h-3.5" />}
            {state.status === 'loading' ? 'Checking…' : 'Check fit'}
          </button>
        </div>
      </form>

      {state.status === 'error' && (
        <div role="alert" className="rounded-2xl border border-red-400/20 bg-red-400/[0.05] p-4 text-[12.5px] text-red-200">
          {state.error}
        </div>
      )}

      {data && (
        <div className="space-y-4" aria-live="polite">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            {data.role && <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">{data.role}</div>}
            <div className="mt-2 flex flex-wrap gap-2">
              {['Direct', 'Transferable', 'Not documented'].map((m) => (
                <span key={m} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 h-6 text-[10.5px] ${MATCH_STYLES[m]}`}>
                  <span className="tabular-nums font-medium">{data.counts?.[m] || 0}</span> {m}
                </span>
              ))}
            </div>
            {data.summary && <p className="mt-3 text-[13px] leading-relaxed text-neutral-300">{data.summary}</p>}
          </div>

          <ul className="space-y-2.5">
            {data.requirements.map((r, i) => (
              <li key={i} className="rounded-2xl border border-white/8 bg-[#0b0b0b] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-[13px] text-white font-medium leading-snug">{r.requirement}</div>
                  <span className={`shrink-0 inline-flex items-center rounded-full border px-2.5 h-6 text-[10.5px] ${MATCH_STYLES[r.match]}`}>{r.match}</span>
                </div>
                {r.evidence && <p className="mt-2 text-[12.5px] leading-relaxed text-neutral-400">{r.evidence}</p>}
                {r.proof && (
                  <a href={r.proof.href} className="mt-2.5 inline-flex items-center gap-1 text-[11.5px] text-neutral-200 underline underline-offset-4 decoration-white/30 hover:decoration-white">
                    {r.proof.label} <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-neutral-500 leading-relaxed">AI-generated from the documented portfolio record. Please confirm details directly with Aniruddha.</p>
        </div>
      )}
    </div>
  );
}


function AssistantAnswer({ content, onCite, children }) {
  const { text, order } = prepareAnswer(content);
  return (
    <div className="max-w-[92%] rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-[13.5px] text-neutral-200 space-y-3">
      <div className="text-neutral-300 leading-relaxed prose prose-invert max-w-none prose-p:my-2 prose-ul:my-2 prose-li:my-0.5">
        <ReactMarkdown
          components={{
            a: ({ node, href = '', children: label, ...props }) => {
              if (href.startsWith('#cite-')) {
                const id = href.slice(6);
                const src = SOURCE_MAP[id];
                return (
                  <button
                    type="button"
                    onClick={() => onCite(src)}
                    title={src ? `Source: ${src.label}` : 'Source'}
                    aria-label={src ? `Source ${label}: ${src.label}` : `Source ${label}`}
                    className="not-prose inline-flex items-center justify-center align-super ml-0.5 min-w-[16px] h-4 px-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-[9.5px] font-semibold leading-none text-emerald-300 hover:bg-emerald-400/25 transition-colors"
                  >
                    {label}
                  </button>
                );
              }
              return (
                <a
                  {...props}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 decoration-white/50 hover:decoration-white font-medium transition-all"
                >{label}</a>
              );
            },
          }}
        >
          {text}
        </ReactMarkdown>
      </div>

      {order.length > 0 && (
        <div className="pt-2 border-t border-white/[0.06]">
          <div className="text-[9.5px] uppercase tracking-[0.2em] text-neutral-500 mb-2">Sources on this site</div>
          <div className="flex flex-wrap gap-1.5">
            {order.map((id, n) => (
              <button
                key={id}
                type="button"
                onClick={() => onCite(SOURCE_MAP[id])}
                className="inline-flex items-center gap-1.5 h-7 pl-1.5 pr-2.5 rounded-full border border-white/10 bg-white/[0.03] text-[11px] text-neutral-300 hover:text-white hover:border-emerald-400/40 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-400/15 text-[9.5px] font-semibold text-emerald-300">{n + 1}</span>
                {SOURCE_MAP[id].label}
                <ArrowUpRight className="w-3 h-3 text-neutral-500" />
              </button>
            ))}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

const SUGGESTIONS = [
  { id: 'trust', label: "Trust & Safety", question: "How has Aniruddha approached Trust & Safety?", icon: ShieldAlert },
  { id: 'ai', label: "AI & Automation", question: "What has he actually built with AI?", icon: Cpu },
  { id: 'impact', label: "Business Impact", question: "What measurable business outcomes has he delivered?", icon: TrendingUp },
  { id: 'leadership', label: "Leadership", question: "Tell me about his leadership experience.", icon: Users },
  { id: 'projects', label: "Case Studies", question: "Show me his most relevant projects.", icon: FolderGit2 }
];

export default function AskAniruddhaDrawer({ isOpen, onClose, request }) {
  const [tab, setTab] = useState('chat');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi, I'm Aniruddha's AI guide.\n\nI can help you quickly understand his experience, leadership approach, business impact and AI work. What would you like to explore?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages, isThinking]);

  // Handle Text-to-Speech Read Aloud
  const handleSpeak = (text, index) => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech is not supported in your browser.");
      return;
    }

    if (speechSynthesis.speaking && speakingIndex === index) {
      speechSynthesis.cancel();
      setSpeakingIndex(null);
      return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(plainText(text));
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setSpeakingIndex(null);
    };

    utterance.onerror = () => {
      setSpeakingIndex(null);
    };

    setSpeakingIndex(index);
    speechSynthesis.speak(utterance);
  };

  // Stop speech when drawer closes
  useEffect(() => {
    if (!isOpen && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
      setSpeakingIndex(null);
    }
  }, [isOpen]);

  const handleQuery = async (queryTypeOrText, isCustom = false) => {
    let userQueryText = queryTypeOrText;
    if (isCustom) {
      const found = SUGGESTIONS.find(s => s.id === queryTypeOrText);
      if (found) {
        userQueryText = found.question;
      }
    }

    trackEvent('ask_ai_question', { kind: isCustom ? queryTypeOrText : 'typed' });
    const newMessages = [...messages, { role: 'user', content: userQueryText }];
    setMessages(newMessages);
    setInput("");
    setIsThinking(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: newMessages.map(m => ({ role: m.role, content: m.content })) 
        })
      });

      if (!res.ok) {
        const info = await res.json().catch(() => ({}));
        throw new Error(info.error || "Stream failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";

      setMessages(prev => [...prev, { role: 'assistant', content: "" }]);
      setIsThinking(false);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const dataText = line.replace("data: ", "").trim();
            if (dataText === "[DONE]") break;
            try {
              const parsed = JSON.parse(dataText);
              const textContent = parsed.choices[0]?.delta?.content || "";
              assistantMessage += textContent;

              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1].content = assistantMessage;
                return updated;
              });
            } catch (e) {
              // skip parse errors on partial chunks
            }
          }
        }
      }
    } catch (err) {
      setIsThinking(false);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: err?.message && err.message !== "Stream failed"
          ? err.message
          : "I couldn't reach the live guide just now. Please try again, or use the contact section."
      }]);
    }
  };

  // Opened from elsewhere on the page (hero chips, buttons) with a preset question or tab
  useEffect(() => {
    if (!request || !isOpen) return;
    if (request.tab === 'fit') {
      setTab('fit');
    } else if (request.question) {
      setTab('chat');
      handleQuery(request.question, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request?.nonce, isOpen]);

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // A citation closes the drawer, scrolls to the source line and highlights it.
  // Sources on other pages (case studies) open that page instead.
  const openCitation = (src) => {
    if (!src) return;
    trackEvent('ask_ai_citation', { source: src.id });
    // The résumé opens in a new tab so the chat stays where it is.
    if (src.href.endsWith('.pdf')) {
      window.open(src.href, '_blank', 'noopener');
      return;
    }
    const onHome = typeof window !== 'undefined' && window.location.pathname === '/';
    if (onHome && src.target && document.getElementById(src.target)) {
      onClose();
      window.setTimeout(() => focusSource(src), 380);
    } else {
      if (onHome) onClose();
      window.location.href = src.href;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    handleQuery(input, false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Ask Aniruddha AI guide"
            className="w-full max-w-xl bg-[#0d0d0d] border-l border-white/10 flex flex-col h-full shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/15">
                  <img
                    src="/aniruddha.jpg"
                    alt="AI Aniruddha"
                    className="w-full h-full object-cover grayscale contrast-110"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium text-white">Ask Aniruddha</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[9px] uppercase tracking-wider text-emerald-400">
                      <Sparkles className="w-2.5 h-2.5" /> AI Guide
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400">Every answer cites the line on this site it comes from</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div role="tablist" aria-label="Ask AI mode" className="px-6 pt-4 flex items-center gap-2 border-b border-white/[0.06] pb-4">
              {[
                ['chat', 'Ask a question', MessageSquareText],
                ['fit', 'Check fit with a JD', ClipboardCheck],
              ].map(([id, label, Icon]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full border text-[11.5px] font-medium transition ${tab === id ? 'border-white/25 bg-white/10 text-white' : 'border-white/10 text-neutral-400 hover:text-white hover:border-white/20'}`}
                >
                  <Icon className="w-3.5 h-3.5" /> {label}
                </button>
              ))}
            </div>

            {tab === 'fit' ? <FitCheck /> : (<>
            {/* Chat Stream */}
            <div className="flex-1 overflow-y-auto scroll-dark p-6 space-y-6">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  {msg.role === 'user' ? (
                    <div className="max-w-[85%] rounded-2xl bg-white text-black px-4 py-3 text-[13.5px] font-medium">
                      {msg.content}
                    </div>
                  ) : (
                    <AssistantAnswer content={msg.content} onCite={openCitation}>

                      {/* Read Out Loud Button */}
                      {msg.content && (
                        <div className="flex items-center pt-2 border-t border-white/[0.06]">
                          <button
                            onClick={() => handleSpeak(msg.content, index)}
                            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors bg-white/[0.03] hover:bg-white/[0.08] px-2.5 py-1 rounded-full border border-white/10"
                            title="Read aloud"
                          >
                            {speakingIndex === index ? (
                              <>
                                <Square className="w-3 h-3 text-emerald-400 animate-pulse" />
                                <span>Stop reading</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3 h-3 text-neutral-400" />
                                <span>Read aloud</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </AssistantAnswer>
                  )}
                </div>
              ))}

              {isThinking && (
                <div className="flex items-center gap-2 text-neutral-400 text-[12.5px] italic p-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Checking the record…
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="p-4 border-t border-white/[0.06] bg-black/60">
              <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 font-medium">
                Suggested Explorations
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {SUGGESTIONS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      onClick={() => handleQuery(s.id, true)}
                      disabled={isThinking}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02] text-neutral-300 text-[11.5px] font-medium whitespace-nowrap hover:bg-white/[0.08] hover:border-white/25 transition-all disabled:opacity-50"
                    >
                      <Icon className="w-3 h-3 text-neutral-400" />
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-black flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Aniruddha..."
                disabled={isThinking}
                className="flex-1 bg-white/[0.03] border border-white/10 rounded-full px-4 py-2.5 text-[13.5px] text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 disabled:opacity-40 transition-all"
                aria-label="Send query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            </>)}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}