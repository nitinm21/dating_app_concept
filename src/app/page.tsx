"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import MatchHeader from "@/components/MatchHeader";
import RevealAnimation from "@/components/RevealAnimation";
import DateCard, { DateIdea } from "@/components/DateCard";
import ItineraryView, { ItineraryStop } from "@/components/ItineraryView";
import SuccessView from "@/components/SuccessView";

// Sample data
const userData = {
  user1: {
    name: "Sarah",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
    interests: ["Art", "Live Music", "Coffee", "Photography"],
  },
  user2: {
    name: "Michael",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    interests: ["Jazz", "Museums", "Wine", "Architecture"],
  },
  sharedInterests: ["Art & Culture", "Live Music", "Fine Dining"],
  location: "Chicago",
};

const dateIdeas: DateIdea[] = [
  {
    id: "1",
    title: "Art & Jazz Evening",
    tagline: "From masterpieces to music in a historic speakeasy",
    description: "Start at the world-renowned Art Institute of Chicago, then wind down with live jazz at the legendary Green Mill—a vintage speakeasy that hosted Al Capone.",
    image: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&h=600&fit=crop",
    duration: "4-5 hours",
    stops: 3,
    tags: ["Art", "Jazz", "History", "Cocktails"],
    vibe: "cultural",
    matchScore: 98,
    previewStops: [
      { name: "Art Institute", type: "museum" },
      { name: "Green Mill", type: "jazz club" },
    ],
  },
  {
    id: "2",
    title: "Lakefront Adventure",
    tagline: "Scenic trails and sunset kayaking on Lake Michigan",
    description: "Explore the beautiful Lakefront Trail with stunning skyline views, then paddle together on Lake Michigan as the sun sets over the city.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    duration: "3-4 hours",
    stops: 2,
    tags: ["Nature", "Active", "Scenic", "Romantic"],
    vibe: "adventurous",
    matchScore: 92,
    previewStops: [
      { name: "Lakefront Trail", type: "trail" },
      { name: "Kayak Chicago", type: "activity" },
    ],
  },
  {
    id: "3",
    title: "Cozy Coffee Crawl",
    tagline: "Hidden gems and artisanal brews in Wicker Park",
    description: "Discover Chicago's best independent coffee shops, from minimalist third-wave cafes to cozy vintage spots perfect for deep conversation.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
    duration: "2-3 hours",
    stops: 3,
    tags: ["Coffee", "Conversation", "Chill", "Local"],
    vibe: "cozy",
    matchScore: 87,
    previewStops: [
      { name: "Intelligentsia", type: "cafe" },
      { name: "Wormhole Coffee", type: "cafe" },
    ],
  },
];

const itineraryStops: Record<string, ItineraryStop[]> = {
  "1": [
    {
      id: "s1",
      time: "2:00",
      name: "The Art Institute of Chicago",
      address: "111 S Michigan Ave",
      description: "One of the oldest and largest art museums in the United States. Explore iconic masterpieces including Sunday on La Grande Jatte, American Gothic, and Nighthawks. Don't miss the Modern Wing's stunning architecture.",
      image: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&h=400&fit=crop",
      duration: "1.5-2 hours",
      tips: "Head to the Modern Wing first for fewer crowds, then work your way to the Impressionist galleries.",
      travelToNext: {
        method: "walk",
        duration: "5 min",
        distance: "0.2 miles",
      },
    },
    {
      id: "s2",
      time: "4:00",
      name: "Intelligentsia Millennium Park",
      address: "53 E Randolph St",
      description: "Award-winning coffee roasters in a sleek, modern space overlooking Millennium Park. Perfect for unwinding after the museum while discussing your favorite pieces.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=400&fit=crop",
      duration: "45 min - 1 hour",
      tips: "Try the Black Cat espresso blend—it's their signature. Grab a seat by the window for great people-watching.",
      travelToNext: {
        method: "transit",
        duration: "25 min",
        distance: "6 miles",
        details: "Red Line to Lawrence",
      },
    },
    {
      id: "s3",
      time: "5:30",
      name: "The Green Mill Cocktail Lounge",
      address: "4802 N Broadway",
      description: "Step back in time at this legendary 1907 jazz club. Once a speakeasy during Prohibition (Al Capone's favorite booth is still there), it now hosts world-class live jazz seven nights a week.",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=400&fit=crop",
      duration: "2+ hours",
      tips: "Arrive by 6 PM to get good seats—no reservations accepted. Order a classic cocktail and soak in the ambiance. Sunday nights feature the famous Poetry Slam.",
    },
  ],
  "2": [
    {
      id: "s1",
      time: "3:00",
      name: "Lakefront Trail at Navy Pier",
      address: "600 E Grand Ave",
      description: "Start your adventure at Navy Pier and head north along the scenic Lakefront Trail. Enjoy stunning views of Lake Michigan on one side and the Chicago skyline on the other.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
      duration: "1-1.5 hours",
      tips: "Rent bikes from Divvy for a faster pace, or take your time walking. The stretch between Navy Pier and North Avenue Beach is particularly beautiful.",
      travelToNext: {
        method: "walk",
        duration: "10 min",
        distance: "0.5 miles",
      },
    },
    {
      id: "s2",
      time: "5:00",
      name: "Kayak Chicago",
      address: "North Avenue Beach",
      description: "Experience the magic of paddling on Lake Michigan as the sun begins to set. Tandem kayaks available for couples—paddle past the skyline for an unforgettable romantic experience.",
      image: "https://images.unsplash.com/photo-1472745942893-4b9f730c7668?w=800&h=400&fit=crop",
      duration: "1.5-2 hours",
      tips: "Book the sunset session for the best views. Waterproof phone pouches are provided—don't miss the photo ops!",
    },
  ],
  "3": [
    {
      id: "s1",
      time: "11:00",
      name: "Intelligentsia Coffee",
      address: "1233 N Honore St, Wicker Park",
      description: "The pioneers of Chicago's third-wave coffee movement. Their light-roasted single-origin coffees are legendary, and the minimalist space is perfect for intimate conversation.",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=400&fit=crop",
      duration: "30-45 min",
      tips: "Ask the barista about their current single-origin offerings. The pour-over is exceptional.",
      travelToNext: {
        method: "walk",
        duration: "8 min",
        distance: "0.3 miles",
      },
    },
    {
      id: "s2",
      time: "12:00",
      name: "Wormhole Coffee",
      address: "1462 N Milwaukee Ave",
      description: "A delightfully quirky cafe filled with '80s memorabilia, including a DeLorean. Great espresso drinks and a fun, nostalgic vibe that's sure to spark conversation.",
      image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&h=400&fit=crop",
      duration: "30-45 min",
      tips: "Get a photo with the DeLorean! Their iced lattes are perfect for warmer days.",
      travelToNext: {
        method: "walk",
        duration: "5 min",
        distance: "0.2 miles",
      },
    },
    {
      id: "s3",
      time: "1:00",
      name: "The Bourgeois Pig",
      address: "738 W Fullerton Ave",
      description: "An eclectic, cozy cafe with mismatched furniture, dim lighting, and a bohemian vibe. The perfect spot to wrap up your coffee crawl with pastries and conversation.",
      image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800&h=400&fit=crop",
      duration: "45 min - 1 hour",
      tips: "Grab a spot on the second floor for more privacy. Their chai latte is a local favorite.",
    },
  ],
};

type AppState = "reveal" | "browse" | "itinerary" | "success";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("reveal");
  const [selectedIdea, setSelectedIdea] = useState<DateIdea | null>(null);

  const handleRevealComplete = useCallback(() => {
    setAppState("browse");
  }, []);

  const handleSelectIdea = (idea: DateIdea) => {
    setSelectedIdea(idea);
    setAppState("itinerary");
  };

  const handleCloseItinerary = () => {
    setAppState("browse");
  };

  const handleConfirmDate = () => {
    setAppState("success");
  };

  const handleMessage = () => {
    // Would navigate to messaging
    console.log("Opening messages...");
  };

  const handleShare = () => {
    // Would open share sheet
    console.log("Opening share...");
  };

  return (
    <main className="min-h-screen bg-[#FFFAF5]">
      {/* Reveal Animation */}
      <AnimatePresence>
        {appState === "reveal" && (
          <RevealAnimation
            onComplete={handleRevealComplete}
            user1Name={userData.user1.name}
            user2Name={userData.user2.name}
          />
        )}
      </AnimatePresence>

      {/* Browse Date Ideas */}
      {appState === "browse" && (
        <div className="min-h-screen">
          {/* Decorative background elements */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl" />
            <div className="absolute top-40 right-10 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-amber-100/30 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
            {/* Header */}
            <MatchHeader
              user1={userData.user1}
              user2={userData.user2}
              sharedInterests={userData.sharedInterests}
              location={userData.location}
            />

            {/* Date Ideas Section */}
            <div className="mt-16">
              <div className="text-center mb-10">
                <p className="text-sm uppercase tracking-[0.2em] text-[#C17B7B] mb-3">Curated For You</p>
                <h2
                  className="text-3xl md:text-4xl font-semibold text-[#2C2C2C]"
                  style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                >
                  Perfect Date Ideas
                </h2>
                <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 mx-auto mt-4" />
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dateIdeas.map((idea, index) => (
                  <DateCard
                    key={idea.id}
                    idea={idea}
                    index={index}
                    onSelect={handleSelectIdea}
                    isSelected={selectedIdea?.id === idea.id}
                  />
                ))}
              </div>
            </div>

            {/* Footer hint */}
            <div className="text-center mt-12 text-[#6B6B6B] text-sm">
              <p>Tap a card to see the full itinerary</p>
            </div>
          </div>
        </div>
      )}

      {/* Itinerary View Modal */}
      <AnimatePresence>
        {appState === "itinerary" && selectedIdea && (
          <ItineraryView
            idea={selectedIdea}
            stops={itineraryStops[selectedIdea.id] || []}
            onClose={handleCloseItinerary}
            onConfirm={handleConfirmDate}
          />
        )}
      </AnimatePresence>

      {/* Success View */}
      {appState === "success" && selectedIdea && (
        <SuccessView
          idea={selectedIdea}
          user1Name={userData.user1.name}
          user2Name={userData.user2.name}
          onMessage={handleMessage}
          onShare={handleShare}
        />
      )}
    </main>
  );
}
