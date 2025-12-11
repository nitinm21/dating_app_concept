"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Clock,
  MapPin,
  Navigation,
  Train,
  Car,
  Footprints,
  Calendar,
  Share2,
  Heart,
  Star,
  ExternalLink,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { DateIdea } from "./DateCard";

export interface ItineraryStop {
  id: string;
  time: string;
  name: string;
  address: string;
  description: string;
  image: string;
  duration: string;
  tips?: string;
  travelToNext?: {
    method: "walk" | "transit" | "drive";
    duration: string;
    distance: string;
    details?: string;
  };
}

interface ItineraryViewProps {
  idea: DateIdea;
  stops: ItineraryStop[];
  onClose: () => void;
  onConfirm: () => void;
}

const travelIcons = {
  walk: Footprints,
  transit: Train,
  drive: Car,
};

export default function ItineraryView({
  idea,
  stops,
  onClose,
  onConfirm,
}: ItineraryViewProps) {
  const [expandedStop, setExpandedStop] = useState<string | null>(stops[0]?.id || null);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleConfirm = () => {
    setIsConfirming(true);
    setTimeout(() => {
      onConfirm();
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={idea.image}
            alt={idea.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title */}
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">{idea.matchScore}% Match for You</span>
            </div>
            <h2
              className="text-3xl font-semibold text-white"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              {idea.title}
            </h2>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto max-h-[calc(90vh-12rem-5rem)]">
          {/* Quick info bar */}
          <div className="px-6 py-4 bg-gradient-to-r from-amber-50 to-rose-50 border-b border-rose-100 flex items-center justify-between">
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-[#6B6B6B]">
                <Clock className="w-4 h-4" />
                <span>{idea.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-[#6B6B6B]">
                <MapPin className="w-4 h-4" />
                <span>{stops.length} stops</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/50 rounded-full transition-colors">
                <Share2 className="w-5 h-5 text-[#6B6B6B]" />
              </button>
              <button className="p-2 hover:bg-white/50 rounded-full transition-colors">
                <Heart className="w-5 h-5 text-[#6B6B6B]" />
              </button>
            </div>
          </div>

          {/* Itinerary timeline */}
          <div className="p-6">
            <h3 className="text-lg font-semibold text-[#2C2C2C] mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              Your Date Itinerary
            </h3>

            <div className="space-y-0">
              {stops.map((stop, index) => {
                const isExpanded = expandedStop === stop.id;
                const isLast = index === stops.length - 1;
                const TravelIcon = stop.travelToNext ? travelIcons[stop.travelToNext.method] : null;

                return (
                  <div key={stop.id}>
                    {/* Stop card */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative"
                    >
                      {/* Timeline line */}
                      {!isLast && (
                        <div className="absolute left-[23px] top-[60px] bottom-[-20px] w-0.5 bg-gradient-to-b from-amber-300 to-rose-200" />
                      )}

                      <div
                        className={`
                          relative flex gap-4 cursor-pointer p-4 rounded-2xl transition-all duration-300
                          ${isExpanded ? 'bg-amber-50/50' : 'hover:bg-gray-50'}
                        `}
                        onClick={() => setExpandedStop(isExpanded ? null : stop.id)}
                      >
                        {/* Time badge */}
                        <div className="flex-shrink-0 w-12 text-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-200/50">
                            <span className="text-white text-xs font-bold">{stop.time}</span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-[#2C2C2C] text-lg">{stop.name}</h4>
                              <p className="text-sm text-[#6B6B6B] flex items-center gap-1 mt-0.5">
                                <MapPin className="w-3 h-3" />
                                {stop.address}
                              </p>
                            </div>
                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-5 h-5 text-[#6B6B6B]" />
                            </motion.div>
                          </div>

                          {/* Expanded content */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-4 space-y-4">
                                  {/* Image */}
                                  <div className="rounded-xl overflow-hidden h-40">
                                    <img
                                      src={stop.image}
                                      alt={stop.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>

                                  {/* Description */}
                                  <p className="text-[#6B6B6B] text-sm">{stop.description}</p>

                                  {/* Duration */}
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="w-4 h-4 text-amber-500" />
                                    <span className="text-[#6B6B6B]">Suggested time: {stop.duration}</span>
                                  </div>

                                  {/* Tips */}
                                  {stop.tips && (
                                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
                                      <div className="flex items-start gap-2">
                                        <Star className="w-4 h-4 text-amber-500 mt-0.5" />
                                        <p className="text-sm text-amber-800">{stop.tips}</p>
                                      </div>
                                    </div>
                                  )}

                                  {/* Get directions button */}
                                  <button className="flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 font-medium">
                                    <Navigation className="w-4 h-4" />
                                    Get Directions
                                    <ExternalLink className="w-3 h-3" />
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>

                    {/* Travel indicator */}
                    {stop.travelToNext && TravelIcon && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 + 0.05 }}
                        className="relative ml-[23px] pl-8 py-3"
                      >
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-full bg-gradient-to-b from-amber-200 to-rose-200" />
                        <div className="flex items-center gap-3 text-sm text-[#6B6B6B] bg-gray-50 rounded-full px-4 py-2 w-fit">
                          <TravelIcon className="w-4 h-4 text-rose-400" />
                          <span>
                            {stop.travelToNext.duration} {stop.travelToNext.method === "walk" ? "walk" : stop.travelToNext.method === "transit" ? "via transit" : "drive"} ({stop.travelToNext.distance})
                          </span>
                          {stop.travelToNext.details && (
                            <span className="text-xs text-[#999]">• {stop.travelToNext.details}</span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fixed bottom CTA */}
        <div className="p-6 bg-white border-t border-gray-100">
          <AnimatePresence mode="wait">
            {!isConfirming ? (
              <motion.button
                key="confirm"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleConfirm}
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-white font-semibold rounded-2xl shadow-lg shadow-amber-200/50 hover:shadow-xl hover:shadow-amber-200/60 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Plan This Date
              </motion.button>
            ) : (
              <motion.div
                key="confirming"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-semibold rounded-2xl shadow-lg flex items-center justify-center gap-3"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
                Adding to your calendars...
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
