import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getChats,
  getChat,
  sendMessage,
  deleteChat,
  getDocuments,
  uploadDocument,
  deleteDocument,
} from "../services/api";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import DocumentsPanel from "../components/DocumentsPanel";

export default function ChatPage() {
  const { user, logout } = useAuth();
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [showDocs, setShowDocs] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [docsLoading, setDocsLoading] = useState(false);

  const loadChats = async () => {
    try {
      const res = await getChats();
      setChats(res.data.chats || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadDocuments = async () => {
    setDocsLoading(true);
    try {
      const res = await getDocuments();
      setDocuments(res.data.documents || []);
    } catch (err) {
      console.error(err);
    } finally {
      setDocsLoading(false);
    }
  };

  useEffect(() => {
    loadChats();
    loadDocuments();
  }, []);

  const selectChat = async (id) => {
    if (id === activeChatId) return;
    setActiveChatId(id);
    setLoading(true);
    try {
      const res = await getChat(id);
      setMessages(res.data.chat.messages || []);
    } catch (err) {
      console.error(err);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
  };

  const handleSend = async (text) => {
    if (!text.trim() || sending) return;
    setSending(true);

    // Optimistic user message
    const tempUserMsg = { role: "user", content: text, _id: Date.now() };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const res = await sendMessage(text, activeChatId);
      const { chatId, message, chat } = res.data;

      if (!activeChatId) {
        setActiveChatId(chatId);
        setChats((prev) => [
          { _id: chatId, title: chat.title, updatedAt: new Date() },
          ...prev,
        ]);
      } else {
        // Update title in sidebar if needed
        setChats((prev) =>
          prev.map((c) =>
            c._id === chatId ? { ...c, title: chat.title, updatedAt: new Date() } : c
          )
        );
      }

      // Replace optimistic + add real assistant
      setMessages((prev) => {
        const withoutTemp = prev.filter((m) => m._id !== tempUserMsg._id);
        return [
          ...withoutTemp,
          { role: "user", content: text },
          {
            role: "assistant",
            content: message.content,
            sources: message.sources || [],
          },
        ];
      });
    } catch (err) {
      setMessages((prev) => [
        ...prev.filter((m) => m._id !== tempUserMsg._id),
        { role: "user", content: text },
        {
          role: "assistant",
          content: "❌ Failed to get response. Please try again.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleDeleteChat = async (id) => {
    try {
      await deleteChat(id);
      setChats((prev) => prev.filter((c) => c._id !== id));
      if (activeChatId === id) {
        setActiveChatId(null);
        setMessages([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (file) => {
    try {
      await uploadDocument(file);
      await loadDocuments();
      return true;
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Upload failed");
      return false;
    }
  };

  const handleDeleteDoc = async (id) => {
    try {
      await deleteDocument(id);
      setDocuments((prev) => prev.filter((d) => d._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-screen flex bg-slate-950 overflow-hidden">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={selectChat}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        user={user}
        onLogout={logout}
        onToggleDocs={() => setShowDocs((s) => !s)}
        showDocs={showDocs}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <ChatWindow
          messages={messages}
          loading={loading}
          sending={sending}
          onSend={handleSend}
          activeChatId={activeChatId}
        />
      </div>

      {showDocs && (
        <DocumentsPanel
          documents={documents}
          loading={docsLoading}
          onUpload={handleUpload}
          onDelete={handleDeleteDoc}
          onClose={() => setShowDocs(false)}
        />
      )}
    </div>
  );
}
