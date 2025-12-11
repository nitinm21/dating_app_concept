"use client";

import { motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Sparkles,
  Star,
  Heart,
  ChevronRight,
  Palette,
  Music,
  Waves,
  TreePine,
  Coffee,
  Wine,
  Utensils
} from "lucide-react";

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

const vibeIcons = {
  romantic: Heart,
  adventurous: Waves,
  cultural: Palette,
  cozy: Coffee,
};

const vibeColors = {
  romantic: "from-rose-400 to-rose-500",
  adventurous: "from-teal-400 to-teal-500",
  cultural: "from-purple-400 to-purple-500",
  cozy: "from-amber-400 to-amber-500",
};

const vibeBgColors = {
  romantic: "bg-rose-50",
  adventurous: "bg-teal-50",
  cultural: "bg-purple-50",
  cozy: "bg-amber-50",
};

export default function DateCard({ idea, index, onSelect, isSelected }: DateCardProps) {
  const VibeIcon = vibeIcons[idea.vibe];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.2 + index * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -8 }}
      onClick={() => onSelect(idea)}
      className={`
        relative cursor-pointer group
        ${isSelected ? 'ring-2 ring-amber-400 ring-offset-4' : ''}
      `}
    >
      {/* Card */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
        {/* Image section */}
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={idea.image}
            alt={idea.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Match score badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + index * 0.15, type: "spring", stiffness: 300 }}
            className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-semibold text-[#2C2C2C]">{idea.matchScore}% Match</span>
          </motion.div>

          {/* Vibe badge */}
          <div className={`absolute top-4 left-4 ${vibeBgColors[idea.vibe]} backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5`}>
            <VibeIcon className={`w-4 h-4 ${idea.vibe === 'romantic' ? 'text-rose-500' : idea.vibe === 'adventurous' ? 'text-teal-500' : idea.vibe === 'cultural' ? 'text-purple-500' : 'text-amber-500'}`} />
            <span className={`text-sm font-medium capitalize ${idea.vibe === 'romantic' ? 'text-rose-600' : idea.vibe === 'adventurous' ? 'text-teal-600' : idea.vibe === 'cultural' ? 'text-purple-600' : 'text-amber-600'}`}>
              {idea.vibe}
            </span>
          </div>

          {/* Title overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3
              className="text-2xl font-semibold text-white mb-1 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              {idea.title}
            </h3>
            <p className="text-white/80 text-sm">{idea.tagline}</p>
          </div>
        </div>

        {/* Content section */}
        <div className="p-5">
          {/* Meta info */}
          <div className="flex items-center gap-4 mb-4 text-sm text-[#6B6B6B]">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{idea.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>{idea.stops} stops</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#6B6B6B] text-sm mb-4 line-clamp-2">
            {idea.description}
          </p>

          {/* Preview stops */}
          <div className="flex items-center gap-2 mb-4">
            {idea.previewStops.map((stop, i) => (
              <div key={i} className="flex items-center">
                <span className="text-xs text-[#2C2C2C] font-medium bg-gray-100 px-2.5 py-1 rounded-full">
                  {stop.name}
                </span>
                {i < idea.previewStops.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-300 mx-1" />
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {idea.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 bg-gradient-to-r from-amber-50 to-rose-50 text-[#C17B7B] rounded-full border border-rose-100"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              w-full py-3.5 rounded-xl font-medium text-sm
              transition-all duration-300
              ${isSelected
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200'
                : 'bg-gray-50 text-[#2C2C2C] hover:bg-gradient-to-r hover:from-amber-400 hover:to-amber-500 hover:text-white hover:shadow-lg hover:shadow-amber-200'
              }
            `}
          >
            {isSelected ? 'Selected' : 'View Itinerary'}
          </motion.button>
        </div>
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg z-10"
        >
          <Heart className="w-5 h-5 text-white fill-white" />
        </motion.div>
      )}
    </motion.div>
  );
}
