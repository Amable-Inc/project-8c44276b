"use client";

interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  image: string;
  location: string;
}

interface ProfileCardProps {
  profile: Profile;
  direction: "left" | "right" | null;
}

export default function ProfileCard({ profile, direction }: ProfileCardProps) {
  const getTransform = () => {
    if (direction === "left") return "translateX(-150%) rotate(-30deg)";
    if (direction === "right") return "translateX(150%) rotate(30deg)";
    return "translateX(0) rotate(0)";
  };

  return (
    <div
      className="absolute inset-0 transition-transform duration-300 ease-out"
      style={{ transform: getTransform() }}
    >
      <div className="relative w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Image */}
        <img
          src={profile.image}
          alt={profile.name}
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Swipe Indicators */}
        {direction === "right" && (
          <div className="absolute top-12 right-12 transform rotate-12">
            <div className="bg-green-500 text-white text-4xl font-bold px-8 py-4 rounded-2xl border-4 border-white shadow-xl">
              LIKE
            </div>
          </div>
        )}
        {direction === "left" && (
          <div className="absolute top-12 left-12 transform -rotate-12">
            <div className="bg-red-500 text-white text-4xl font-bold px-8 py-4 rounded-2xl border-4 border-white shadow-xl">
              NOPE
            </div>
          </div>
        )}

        {/* Profile Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-end justify-between mb-2">
            <div>
              <h2 className="text-3xl font-bold mb-1">
                {profile.name}, {profile.age}
              </h2>
              <div className="flex items-center gap-1 text-sm opacity-90">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>{profile.location}</span>
              </div>
            </div>
            <button className="bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
          <p className="text-base opacity-90">{profile.bio}</p>
        </div>
      </div>
    </div>
  );
}
