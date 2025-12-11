"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles, Heart } from "lucide-react";

interface RevealAnimationProps {
  onComplete: () => void;
  user1Name: string;
  user2Name: string;
}

export default function RevealAnimation({
  onComplete,
  user1Name,
  user2Name,
}: RevealAnimationProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 2500),
      setTimeout(() => setStage(4), 3500),
      setTimeout(() => onComplete(), 4500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 4 && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated gradient background */}
          <motion.div
            className="absolute inset-0"
            initial={{ background: "linear-gradient(135deg, #FFFAF5 0%, #FDF8F0 100%)" }}
            animate={{
              background: stage >= 2
                ? "linear-gradient(135deg, #FEF3E2 0%, #F7E7CE 50%, #FDF8F0 100%)"
                : "linear-gradient(135deg, #FFFAF5 0%, #FDF8F0 100%)",
            }}
            transition={{ duration: 1 }}
          />

          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: i % 2 === 0 ? "#F5A623" : "#E8B4BC",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: stage >= 1 ? [0, 0.6, 0] : 0,
                scale: stage >= 1 ? [0, 1, 0] : 0,
                y: stage >= 1 ? [0, -100] : 0,
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
          ))}

          {/* Central content */}
          <div className="relative z-10 text-center">
            {/* Stage 1: Envelope opening */}
            <AnimatePresence mode="wait">
              {stage === 1 && (
                <motion.div
                  key="envelope"
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 1.2, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="relative"
                >
                  <div className="w-32 h-24 bg-gradient-to-br from-rose-200 to-rose-300 rounded-lg shadow-xl relative overflow-hidden">
                    {/* Envelope flap */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-br from-rose-300 to-rose-400 origin-top"
                      initial={{ rotateX: 0 }}
                      animate={{ rotateX: 180 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      style={{
                        clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                        transformStyle: "preserve-3d",
                      }}
                    />
                    {/* Heart seal */}
                    <motion.div
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Heart className="w-5 h-5 text-white fill-white" />
                    </motion.div>
                  </div>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 text-[#C17B7B] text-lg font-medium"
                  >
                    A special invitation...
                  </motion.p>
                </motion.div>
              )}

              {stage === 2 && (
                <motion.div
                  key="matching"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  {/* Two hearts coming together */}
                  <div className="relative h-32 flex items-center justify-center">
                    <motion.div
                      initial={{ x: -100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="w-20 h-20 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-semibold text-lg" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                        {user1Name.charAt(0)}
                      </span>
                    </motion.div>

                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                      className="mx-4"
                    >
                      <Heart className="w-10 h-10 text-amber-400 fill-amber-400" />
                    </motion.div>

                    <motion.div
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="w-20 h-20 bg-gradient-to-br from-amber-300 to-amber-400 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-semibold text-lg" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                        {user2Name.charAt(0)}
                      </span>
                    </motion.div>
                  </div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-2xl text-[#2C2C2C] font-medium"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    {user1Name} & {user2Name}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-[#6B6B6B]"
                  >
                    both want to meet!
                  </motion.p>
                </motion.div>
              )}

              {stage === 3 && (
                <motion.div
                  key="preparing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400 to-rose-400 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Sparkles className="w-8 h-8 text-white" />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl text-[#2C2C2C]"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    Curating perfect date ideas...
                  </motion.p>

                  {/* Loading dots */}
                  <div className="flex justify-center gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-3 h-3 bg-amber-400 rounded-full"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Radial glow effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle at center, transparent 0%, rgba(255, 250, 245, 0.8) 70%)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
