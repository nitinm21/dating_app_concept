"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Clock,
  Heart,
  Share2,
  MessageCircle,
  CheckCircle,
  Sparkles,
  Bell,
} from "lucide-react";
import { DateIdea } from "./DateCard";
import confetti from "canvas-confetti";
import { useEffect } from "react";

interface SuccessViewProps {
  idea: DateIdea;
  user1Name: string;
  user2Name: string;
  onMessage: () => void;
  onShare: () => void;
}

export default function SuccessView({
  idea,
  user1Name,
  user2Name,
  onMessage,
  onShare,
}: SuccessViewProps) {
  useEffect(() => {
    // Trigger confetti on mount
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#F5A623", "#FDB857", "#E8B4BC", "#C17B7B", "#FFD700"],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#F5A623", "#FDB857", "#E8B4BC", "#C17B7B", "#FFD700"],
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-lg w-full">
        {/* Success card */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-amber-400 via-amber-500 to-rose-400 p-8 text-center relative overflow-hidden">
            {/* Animated sparkles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${20 + Math.sin(i) * 30}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                <Sparkles className="w-4 h-4 text-white/60" />
              </motion.div>
            ))}

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <CheckCircle className="w-10 h-10 text-amber-500" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-semibold text-white mb-2"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              It&apos;s a Date!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/90"
            >
              Your date has been added to both calendars
            </motion.p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Date summary */}
            <div className="bg-gradient-to-r from-amber-50 to-rose-50 rounded-2xl p-4 border border-rose-100">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={idea.image}
                    alt={idea.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3
                    className="font-semibold text-[#2C2C2C] text-lg"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    {idea.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-[#6B6B6B]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {idea.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {idea.stops} stops
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar notification */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-grow">
                <p className="font-medium text-green-800">Added to Calendar</p>
                <p className="text-sm text-green-600">Both {user1Name} & {user2Name} will receive reminders</p>
              </div>
            </motion.div>

            {/* Notification reminder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-grow">
                <p className="font-medium text-blue-800">Reminder Set</p>
                <p className="text-sm text-blue-600">You&apos;ll get a reminder 1 day before your date</p>
              </div>
            </motion.div>

            {/* Action buttons */}
            <div className="space-y-3">
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onMessage}
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-amber-200/50 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Message {user2Name}
              </motion.button>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onShare}
                className="w-full py-4 bg-gray-100 text-[#2C2C2C] font-medium rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
              >
                <Share2 className="w-5 h-5" />
                Share Date Plan
              </motion.button>
            </div>

            {/* Romantic footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-center pt-4"
            >
              <p className="text-sm text-[#6B6B6B] flex items-center justify-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                Wishing you a wonderful time together
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
