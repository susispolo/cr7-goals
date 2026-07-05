"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            {t.contact.heading}
          </h2>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            {t.contact.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Telegram */}
          <motion.a
            href="https://t.me/kakaciya"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/8 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-7 h-7 text-gold" />
            </div>
            <div>
              <p className="text-sm text-gray mb-1">{t.contact.telegram}</p>
              <p className="text-white font-semibold text-lg">@kakaciya</p>
            </div>
          </motion.a>

          {/* Email */}
          <motion.a
            href="mailto:saeeeed20002@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/8 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
              <Mail className="w-7 h-7 text-gold" />
            </div>
            <div>
              <p className="text-sm text-gray mb-1">{t.contact.email}</p>
              <p className="text-white font-semibold text-lg break-all">
                saeeeed20002@gmail.com
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
