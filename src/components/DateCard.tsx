"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";

export interface DateIdea {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  duration: string;
  stops: number;
  tags: string[];
  vibe: "romantic" | "adventurous" | "cultural" | "cozy";
  matchScore: number;
  previewStops: {
    name: string;
    type: string;
  }[];
}

interface DateCardProps {
  idea: DateIdea;
  index: number;
  onSelect: (idea: DateIdea) => void;
  isSelected: boolean;
}

export default function DateCard({ idea, index, onSelect, isSelected }: DateCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.2 + index * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(idea)}
      className={`
        relative cursor-pointer group
        ${isSelected ? 'ring-2 ring-amber-400 ring-offset-4' : ''}
      `}
    >
      {/* Card - image focused with overlay text */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
        <div className="relative h-80 overflow-hidden">
          {/* Image */}
          <motion.img
            src={idea.image}
            alt={idea.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />

          {/* Gradient overlay - stronger at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Match score - minimal pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.15 }}
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs font-semibold text-[#2C2C2C]">{idea.matchScore}%</span>
          </motion.div>

          {/* Content overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3
              className="text-2xl font-semibold text-white mb-1.5 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              {idea.title}
            </h3>
            <p className="text-white/75 text-sm mb-4">{idea.tagline}</p>

            {/* Minimal info row */}
            <div className="flex items-center gap-3 text-white/60 text-xs">
              <span>{idea.duration}</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>{idea.stops} stops</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg z-10"
        >
          <Heart className="w-4 h-4 text-white fill-white" />
        </motion.div>
      )}
    </motion.div>
  );
}
