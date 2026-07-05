"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import welcomeAnimation from "@/public/animations/welcome.json";
import { isNameAllowed } from "@/lib/bannedNames";
import { useLanguage } from "@/context/LanguageContext";

interface ChatLoginProps {
  onLogin: (username: string) => void;
}

export default function ChatLogin({ onLogin }: ChatLoginProps) {
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmed = name.trim();
    if (!trimmed) {
      setError(lang === "fa" ? "نام را وارد کنید" : "Please enter a name");
      return;
    }

    const validation = isNameAllowed(trimmed);
    if (!validation.allowed) {
      setError(validation.reason || "Invalid name");
      return;
    }

    localStorage.setItem("chat-username", trimmed);
    onLogin(trimmed);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      {/* Lottie Animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-40 h-40 mb-2"
      >
        <Lottie
          animationData={welcomeAnimation}
          loop={false}
          className="w-full h-full"
        />
      </motion.div>

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="text-white font-heading text-xl font-bold mb-1"
      >
        {lang === "fa" ? "ورود به چت" : "Join the Chat"}
      </motion.h3>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="text-gray text-sm mb-6 text-center max-w-[250px]"
      >
        {lang === "fa"
          ? "با طرفداران رونالدو از سراسر جهان گفتگو کنید"
          : "Chat with Ronaldo fans from around the world"}
      </motion.p>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        onSubmit={handleSubmit}
        className="w-full max-w-[300px]"
      >
        <div className="relative">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder={lang === "fa" ? "نام خود را وارد کنید..." : "Enter your name..."}
            maxLength={20}
            className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white text-base placeholder-gray/60 focus:outline-none focus:border-gold/50 focus:bg-white/8 transition-all duration-300 text-center font-medium"
          />
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 focus-within:opacity-100 transition-opacity duration-300"
            style={{
              boxShadow: "0 0 20px rgba(45, 212, 168, 0.15)",
            }}
          />
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red text-xs mt-2 text-center"
          >
            {error}
          </motion.p>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full mt-4 px-5 py-4 rounded-2xl font-bold text-bg transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #2dd4a8 0%, #10b981 100%)",
            boxShadow: "0 4px 20px rgba(45, 212, 168, 0.3)",
          }}
        >
          {lang === "fa" ? "ورود به چت" : "Start Chatting"}
        </motion.button>
      </motion.form>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="text-gray/40 text-xs mt-4 text-center"
      >
        {lang === "fa"
          ? "نام شما برای دیگران قابل مشاهده است"
          : "Your name will be visible to others"}
      </motion.p>
    </div>
  );
}
