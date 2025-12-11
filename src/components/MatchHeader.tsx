"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface MatchHeaderProps {
  user1: {
    name: string;
    image: string;
    interests: string[];
  };
  user2: {
    name: string;
    image: string;
    interests: string[];
  };
  sharedInterests: string[];
  location: string;
}

export default function MatchHeader({
  user1,
  user2,
  sharedInterests,
  location,
}: MatchHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-amber-100/40 via-rose-100/30 to-amber-100/40 rounded-full blur-3xl" />
      </div>

      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 0.6, type: "spring", stiffness: 200 }}
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 mb-4"
        >
          <Sparkles className="w-6 h-6 text-white" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm uppercase tracking-[0.2em] text-[#C17B7B] font-medium mb-2"
        >
          It&apos;s a Match
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-5xl font-semibold text-[#2C2C2C] mb-3"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
        >
          You both want to meet!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-[#6B6B6B] text-lg"
        >
          Here are some perfect date ideas for you in {location}
        </motion.p>
      </div>

      {/* Profile pictures with connecting heart */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="relative"
        >
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
            <img
              src={user1.image}
              alt={user1.name}
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 300 }}
            className="absolute -bottom-1 -right-1 w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-md"
          >
            <span className="text-white text-xs font-medium">✓</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
          className="relative z-10"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
            <Heart className="w-7 h-7 text-white fill-white" />
          </div>
          {/* Sparkle effects */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-400 rounded-full"
              style={{
                top: `${20 + Math.sin(i * 1.5) * 30}%`,
                left: `${20 + Math.cos(i * 1.5) * 30}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                delay: 1.2 + i * 0.15,
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="relative"
        >
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
            <img
              src={user2.image}
              alt={user2.name}
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.3, type: "spring", stiffness: 300 }}
            className="absolute -bottom-1 -left-1 w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-md"
          >
            <span className="text-white text-xs font-medium">✓</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Names */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center mb-6"
      >
        <p className="text-xl text-[#2C2C2C] font-medium">
          <span style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }} className="text-2xl">
            {user1.name}
          </span>
          <span className="mx-3 text-[#E8B4BC]">&</span>
          <span style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }} className="text-2xl">
            {user2.name}
          </span>
        </p>
      </motion.div>

      {/* Shared interests */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="flex flex-wrap justify-center gap-2"
      >
        <span className="text-sm text-[#6B6B6B] mr-2 self-center">You both love:</span>
        {sharedInterests.map((interest, index) => (
          <motion.span
            key={interest}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 + index * 0.1 }}
            className="px-4 py-1.5 bg-gradient-to-r from-amber-50 to-rose-50 text-[#C17B7B] text-sm rounded-full border border-rose-100 font-medium"
          >
            {interest}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
