import {
  MessageSquarePlus,
  MessageSquare,
  Trash2,
  FileText,
  LogOut,
  X,
} from "lucide-react";

export default function Sidebar({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  user,
  onLogout,
  onToggleDocs,
  showDocs,
}) {
  return (
    <aside className="w-72 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-sky-400" />
          </div>
          <span className="font-semibold text-white">RAG AI Chat</span>
        </div>
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium transition"
        >
          <MessageSquarePlus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {chats.length === 0 && (
          <p className="text-slate-500 text-sm text-center py-8">No chats yet</p>
        )}
        {chats.map((chat) => (
          <div
            key={chat._id}
            className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition ${
              activeChatId === chat._id
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
            }`}
            onClick={() => onSelectChat(chat._id)}
          >
            <MessageSquare className="w-4 h-4 flex-shrink-0 opacity-60" />
            <span className="flex-1 text-sm truncate">{chat.title}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm("Delete this chat?")) onDeleteChat(chat._id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        <button
          onClick={onToggleDocs}
          className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition ${
            showDocs
              ? "bg-sky-600/20 text-sky-400"
              : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          }`}
        >
          <FileText className="w-4 h-4" />
          Documents
        </button>

        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium text-white">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
          <button
            onClick={onLogout}
            className="p-1.5 text-slate-500 hover:text-red-400 transition"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
