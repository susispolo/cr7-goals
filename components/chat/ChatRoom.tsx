"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ref,
  push,
  query,
  orderByChild,
  limitToLast,
  onValue,
} from "firebase/database";
import { db } from "@/lib/firebase";
import { Send, LogOut, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ChatRoomProps {
  username: string;
  onLogout: () => void;
}

interface Message {
  id: string;
  username: string;
  text: string;
  timestamp: number;
}

export default function ChatRoom({ username, onLogout }: ChatRoomProps) {
  const { lang } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const messagesRef = ref(db, "messages");
    const q = query(messagesRef, orderByChild("timestamp"), limitToLast(100));

    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setMessages([]);
        return;
      }
      const msgs: Message[] = Object.entries(data).map(
        ([id, val]: [string, any]) => ({
          id,
          username: val.username,
          text: val.text,
          timestamp: val.timestamp,
        })
      );
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    setSending(true);
    try {
      const messagesRef = ref(db, "messages");
      await push(messagesRef, {
        username,
        text,
        timestamp: Date.now(),
      });
      setInput("");
    } catch (err) {
      console.error("Failed to send message:", err);
    }
    setSending(false);
  };

  const formatTime = (timestamp: number) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      "from-gold to-emerald",
      "from-neon-blue to-gold",
      "from-red to-yellow",
      "from-emerald to-neon-blue",
      "from-yellow to-red",
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b border-white/5"
        style={{
          background: "linear-gradient(180deg, rgba(45, 212, 168, 0.08) 0%, transparent 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-emerald flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-bg" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">
              {lang === "fa" ? "اتاق گفتگو" : "Chat Room"}
            </h4>
            <p className="text-gray text-xs">
              {messages.length} {lang === "fa" ? "پیام" : "messages"} · {username}
            </p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onLogout}
          className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-gray hover:text-white hover:bg-white/10 transition-all duration-200"
          title={lang === "fa" ? "خروج" : "Logout"}
        >
          <LogOut className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Messages */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto px-5 py-5 space-y-5"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(45, 212, 168, 0.2) transparent",
        }}
      >
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full text-center"
          >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <MessageCircle className="w-10 h-10 text-gold/50" />
            </div>
            <p className="text-gray text-sm mb-1">
              {lang === "fa"
                ? "هنوز پیامی نیست"
                : "No messages yet"}
            </p>
            <p className="text-gray/50 text-xs">
              {lang === "fa"
                ? "اولین نفری باشید که شروع می‌کند!"
                : "Be the first to say something!"}
            </p>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, index) => {
            const isOwn = msg.username === username;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`flex items-end gap-2 max-w-[85%] ${
                    isOwn ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  {!isOwn && (
                    <div
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(
                        msg.username
                      )} flex items-center justify-center flex-shrink-0`}
                    >
                      <span className="text-bg text-xs font-bold">
                        {msg.username[0].toUpperCase()}
                      </span>
                    </div>
                  )}

                  {/* Message bubble */}
                  <div>
                    {!isOwn && (
                      <p className="text-xs text-gold font-semibold mb-1 ml-10">
                        {msg.username}
                      </p>
                    )}
                    <div
                      className={`px-6 py-5 rounded-3xl ${
                        isOwn
                          ? "rounded-br-xl"
                          : "rounded-bl-xl"
                      }`}
                      style={{
                        background: isOwn
                          ? "linear-gradient(135deg, rgba(45, 212, 168, 0.25) 0%, rgba(16, 185, 129, 0.2) 100%)"
                          : "rgba(255, 255, 255, 0.05)",
                        boxShadow: isOwn
                          ? "0 2px 10px rgba(45, 212, 168, 0.1)"
                          : "0 2px 10px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <p className="text-white text-sm leading-relaxed">
                        {msg.text}
                      </p>
                    </div>
                    <p
                      className={`text-[10px] text-gray/40 mt-1 ${
                        isOwn ? "text-right mr-1" : "ml-10"
                      }`}
                    >
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSend}
        className="px-5 py-5 border-t border-white/5"
        style={{
          background: "linear-gradient(0deg, rgba(45, 212, 168, 0.05) 0%, transparent 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "fa" ? "پیام بنویسید..." : "Type a message..."
              }
              maxLength={500}
              className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white text-base placeholder-gray/50 focus:outline-none focus:border-gold/40 focus:bg-white/8 transition-all duration-300"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!input.trim() || sending}
            className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: input.trim()
                ? "linear-gradient(135deg, #2dd4a8 0%, #10b981 100%)"
                : "rgba(255, 255, 255, 0.05)",
              boxShadow: input.trim()
                ? "0 4px 15px rgba(45, 212, 168, 0.3)"
                : "none",
            }}
          >
            <Send
              className={`w-5 h-5 ${
                input.trim() ? "text-bg" : "text-gray/50"
              }`}
            />
          </motion.button>
        </div>
      </form>
    </div>
  );
}
