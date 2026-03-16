"use client";

import { useState } from "react";
import ProfileCard from "@/components/ProfileCard";
import ActionButtons from "@/components/ActionButtons";

const profiles = [
  {
    id: 1,
    name: "María",
    age: 25,
    bio: "Amante de la naturaleza y los viajes ✈️",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop",
    location: "Madrid, España"
  },
  {
    id: 2,
    name: "Carlos",
    age: 28,
    bio: "Fotógrafo profesional 📸 | Coffee lover ☕",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=800&fit=crop",
    location: "Barcelona, España"
  },
  {
    id: 3,
    name: "Sofía",
    age: 26,
    bio: "Bailarina y profesora de yoga 🧘‍♀️",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop",
    location: "Valencia, España"
  },
  {
    id: 4,
    name: "Diego",
    age: 30,
    bio: "Chef apasionado | Amante de los perros 🐕",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    location: "Sevilla, España"
  },
  {
    id: 5,
    name: "Laura",
    age: 24,
    bio: "Artista digital 🎨 | Lectora empedernida 📚",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop",
    location: "Bilbao, España"
  },
  {
    id: 6,
    name: "Javier",
    age: 27,
    bio: "Desarrollador de software 💻 | Gamer ocasional 🎮",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&h=800&fit=crop",
    location: "Málaga, España"
  }
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const handleSwipe = (dir: "left" | "right") => {
    setDirection(dir);
    setTimeout(() => {
      if (currentIndex < profiles.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex(0);
      }
      setDirection(null);
    }, 300);
  };

  const currentProfile = profiles[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            LoveMatch
          </h1>
          <div className="flex gap-4">
            <button className="text-gray-600 hover:text-pink-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </button>
            <button className="text-gray-600 hover:text-pink-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-6 py-8">
        <div className="relative h-[600px] mb-8">
          <ProfileCard 
            profile={currentProfile} 
            direction={direction}
          />
        </div>

        <ActionButtons onLike={() => handleSwipe("right")} onDislike={() => handleSwipe("left")} />

        {/* Progress Indicator */}
        <div className="mt-6 text-center text-sm text-gray-600">
          {currentIndex + 1} / {profiles.length}
        </div>
      </main>
    </div>
  );
}
