"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import ChatLogin from "./ChatLogin";
import ChatRoom from "./ChatRoom";

export default function ChatPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("chat-username");
    if (saved) setUsername(saved);
  }, []);

  const handleLogin = (name: string) => {
    setUsername(name);
  };

  const handleLogout = () => {
    localStorage.removeItem("chat-username");
    setUsername(null);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 left-6 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-lg overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #2dd4a8 0%, #10b981 100%)",
          boxShadow: isOpen
            ? "0 4px 20px rgba(45, 212, 168, 0.2)"
            : "0 0 30px rgba(45, 212, 168, 0.4), 0 0 60px rgba(45, 212, 168, 0.2)",
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-7 h-7 text-bg" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex items-center justify-center"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 11.5C21 16.1944 16.9706 20 12 20C10.5729 20 9.22761 19.6858 8.0403 19.1346L3 20L4.32885 15.6658C3.48357 14.3132 3 12.7101 3 11C3 6.30558 7.02944 2.5 12 2.5C16.9706 2.5 21 6.30558 21 11.5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 left-6 z-50 w-[380px] h-[540px] max-w-[calc(100vw-48px)] max-h-[calc(100vh-120px)] rounded-3xl overflow-hidden flex flex-col"
            style={{
              background: "linear-gradient(180deg, #0f1a14 0%, #0a0f0d 100%)",
              boxShadow:
                "0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(45, 212, 168, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(45, 212, 168, 0.15)",
            }}
          >
            {/* Decorative top gradient */}
            <div
              className="absolute top-0 left-0 right-0 h-32 opacity-30 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top, rgba(45, 212, 168, 0.3) 0%, transparent 70%)",
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
              {username ? (
                <ChatRoom username={username} onLogout={handleLogout} />
              ) : (
                <ChatLogin onLogin={handleLogin} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
