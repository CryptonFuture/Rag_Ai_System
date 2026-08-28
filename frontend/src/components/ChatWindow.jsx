import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Bot, User, FileText, Loader2 } from "lucide-react";

export default function ChatWindow({ messages, loading, sending, onSend, activeChatId }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    onSend(input.trim());
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="h-14 flex items-center px-6 border-b border-slate-800 bg-slate-900/50">
        <h2 className="text-sm font-medium text-slate-300">
          {activeChatId ? "Conversation" : "New Conversation"}
        </h2>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 text-sky-500 animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-4">
              <Bot className="w-8 h-8 text-sky-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Welcome to RAG AI Chat
            </h3>
            <p className="text-slate-400 max-w-md text-sm leading-relaxed">
              Upload documents from the sidebar, then ask questions. The AI will
              retrieve relevant context and answer based on your files.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {[
                "What is this document about?",
                "Summarize the key points",
                "Explain the main concepts",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => onSend(q)}
                  className="px-3 py-1.5 text-xs rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:border-sky-500/50 hover:text-sky-300 transition"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 max-w-3xl mx-auto ${
                msg.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                  msg.role === "user"
                    ? "bg-sky-600"
                    : "bg-slate-700"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-sky-300" />
                )}
              </div>

              <div
                className={`flex-1 rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-sky-600/20 border border-sky-500/20 text-white"
                    : "bg-slate-800/80 border border-slate-700/50 text-slate-200"
                }`}
              >
                <div className="prose-chat text-sm">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>

                {/* Sources */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-700/50">
                    <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
                      <FileText className="w-3 h-3" /> Sources
                    </p>
                    <div className="space-y-1.5">
                      {msg.sources.map((s, i) => (
                        <div
                          key={i}
                          className="text-xs bg-slate-900/60 rounded-lg px-2.5 py-1.5 text-slate-400"
                        >
                          <span className="text-sky-400 font-medium">
                            {s.filename}
                          </span>
                          {s.snippet && (
                            <p className="mt-0.5 line-clamp-2 opacity-80">
                              {s.snippet}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {sending && (
          <div className="flex gap-3 max-w-3xl mx-auto">
            <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
              <Bot className="w-4 h-4 text-sky-300" />
            </div>
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl px-4 py-3">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-sky-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-sky-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-800 bg-slate-900/50 p-4">
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto flex gap-3 items-end"
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your documents..."
            rows={1}
            className="flex-1 resize-none rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent max-h-32"
            style={{ minHeight: "48px" }}
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="h-12 w-12 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition shadow-lg shadow-sky-600/20"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </form>
        <p className="text-center text-xs text-slate-600 mt-2">
          Answers are generated using Retrieval-Augmented Generation
        </p>
      </div>
    </div>
  );
}
