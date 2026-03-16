"use client";

interface ActionButtonsProps {
  onLike: () => void;
  onDislike: () => void;
}

export default function ActionButtons({ onLike, onDislike }: ActionButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-6">
      {/* Dislike Button */}
      <button
        onClick={onDislike}
        className="group relative bg-white rounded-full p-5 shadow-lg hover:shadow-xl transition-all hover:scale-110 active:scale-95"
      >
        <svg
          className="w-8 h-8 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
        <div className="absolute inset-0 rounded-full bg-red-500/10 scale-0 group-hover:scale-100 transition-transform" />
      </button>

      {/* Super Like Button */}
      <button
        className="group relative bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-4 shadow-lg hover:shadow-xl transition-all hover:scale-110 active:scale-95"
      >
        <svg
          className="w-7 h-7 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </button>

      {/* Like Button */}
      <button
        onClick={onLike}
        className="group relative bg-white rounded-full p-5 shadow-lg hover:shadow-xl transition-all hover:scale-110 active:scale-95"
      >
        <svg
          className="w-8 h-8 text-green-500"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
            clipRule="evenodd"
          />
        </svg>
        <div className="absolute inset-0 rounded-full bg-green-500/10 scale-0 group-hover:scale-100 transition-transform" />
      </button>
    </div>
  );
}
