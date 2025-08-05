

// Showcard.tsx
import { IconBookmark, IconBookmarkFilled } from "@tabler/icons-react";
// import { useState } from "react";
import Small from "../Image/Small";
type ShowcardProps = {
  imageUrl: string;
  onUnsave: (url: string) => void;
  isSaved: boolean;
};

function Showcard({ imageUrl, onUnsave, isSaved }: ShowcardProps) {
  return (
    <div className="border-2 flex p-4 rounded-lg gap-4 backdrop-blur hover:cursor-pointer border-white/30 items-center">
      <div className="w-[30%] object-cover">
        <Small
          imageSrc={imageUrl}
          containerHeight="120px"
          containerWidth="120px"
          imageHeight="80px"
          imageWidth="80px"
          incart
        />
      </div>

      <div className="w-[70%] flex flex-col gap-1">
        <div className="flex gap-10">
          <div className="text-lg font-semibold">Cosmic Name</div>
          <div className="w-[20%] flex justify-end">
            <button onClick={() => onUnsave(imageUrl)}>
              {isSaved ? (
                <IconBookmarkFilled size={28} color="#facc15" />
              ) : (
                <IconBookmark size={28} color="#333" />
              )}
            </button>
          </div>
        </div>
        <div className="text-gray-600 text-sm line-clamp-4">
          Saved from your favorites.
        </div>
        <div className="flex justify-end mr-4">
          <div className="text-xs text-blue-400 right-0">unsplash.com</div>
        </div>
      </div>
    </div>
  );
}

export default Showcard;
