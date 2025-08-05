import { useEffect, useState } from "react";
import Small from "../Image/Small";

interface ImageData {
  url: string;
  description: string;
  name: string;
}

function Similarimagecard({
  word,
  onWordClick,
}: {
  word: string;
  onWordClick: (name: string) => void;
}) {
  const [images, setImages] = useState<ImageData[]>([]);

  useEffect(() => {
    if (!word) return;

    fetch(
      `https://api.unsplash.com/search/photos?query=${word}&per_page=2&client_id=UOdlNyjNjxiekmEJTfAW7UV101sJkFM-Facms5-xsXo`
    )
      .then((res) => res.json())
      .then((data) => {
        const formatted = (data.results || []).slice(0, 1).map((item: any) => ({
          url: item.urls.small,
          description:
            item.alt_description ||
            item.description ||
            "No description available",
          name: item.user?.name || "Unknown",
        }));
        setImages(formatted);
      });
  }, [word]);

  return (
    <div className="w-full flex flex-col gap-2 mb-3">
      {images.map((img, idx) => (
        <div
          key={idx}
          onClick={() => onWordClick(word)}
          className="flex items-center gap-2  p-2 border-1 border border-mineShaft-600/30 rounded-xl"
        >
          <Small
            imageSrc={img.url}
            containerHeight="100px"
            containerWidth="100px"
            imageHeight="70px"
            imageWidth="70px"
          />
          <div className=" text-white max-w-[180px]">
            <div className="font-semibold truncate">{img.name}</div>
            <div className="text-xs text-mineShaft-400 line-clamp-3">
              {img.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Similarimagecard;
