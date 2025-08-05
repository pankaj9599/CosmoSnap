import { useEffect, useState } from "react";
import { Button, Divider } from "@mantine/core";
import TiltedCard from "./TiltedCard";
import Searchbar from "../Components/Searchbar";
import Blurtext from "../Components/Blurtext";
import Similar from "./Similar";
import { myAxios } from "../Connector/Axios";
type ImagesProps = {
  savedImages: string[];
  setSavedImages: React.Dispatch<React.SetStateAction<string[]>>;
  photos: any[];
  setPhotos: React.Dispatch<React.SetStateAction<any[]>>;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
};

function Images({
  savedImages,
  setSavedImages,
  photos,
  setPhotos,
  query,
  setQuery,
}: ImagesProps) {
  const [page, setPage] = useState(1);
  const [similarWords, setSimilarWords] = useState<any[]>([]);
  const handleLoadMore = () => setPage((prev) => prev + 1);

  const toggleSaveImage = async (imageUrl: string) => {
  const isAlreadySaved = savedImages.includes(imageUrl);

  if (!isAlreadySaved) {
    try {
      await myAxios.post("/save", {
        url: imageUrl,
        name: "Untitled",
        description: "No description",
      });
    } catch (error) {
      console.error("Error saving image:", error);
    }
  } else {
    await handleDeleteImage(imageUrl);
  }

  // Refresh saved image state
  try {
    const res = await myAxios.get("/all");
    const urls = res.data.map((img: any) => img.url);
    setSavedImages(urls);
  } catch (err) {
    console.error("Failed to fetch images:", err);
  }
};


  const handleDeleteImage = async (imageUrl: string) => {
    try {
      // First, get all saved images to find the ID
      const res = await myAxios.get("/all");
      const saved = res.data;

      const imageToDelete = saved.find((img: any) => img.url === imageUrl);
      if (!imageToDelete) {
        console.warn("Image not found in DB");
        return;
      }

      await myAxios.delete(`/delete/${imageToDelete.id}`);

      // Refresh saved image list
      const updatedRes = await myAxios.get("/all");
      const urls = updatedRes.data.map((img: any) => img.url);
      setSavedImages(urls);
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleSimilarClick = (name: string) => {
    setQuery(name);
  };

  useEffect(() => {
    const debounceSimilar = setTimeout(() => {
      if (query.trim() === "") {
        setSimilarWords([]);
        return;
      }

      fetch(`https://api.datamuse.com/words?ml=${query}&max=6`)
        .then((res) => res.json())
        .then((data) => setSimilarWords(data));
    }, 500);

    return () => clearTimeout(debounceSimilar);
  }, [query]);

  // Reset page to 1 when query changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  useEffect(() => {
    const debouncing = setTimeout(() => {
      if (query.trim() === "") {
        setPhotos([]);
        return;
      }

      fetch(
        `https://api.unsplash.com/search/photos?query=${query}&page=${page}&per_page=12&client_id=UOdlNyjNjxiekmEJTfAW7UV101sJkFM-Facms5-xsXo`
      )
        .then(async (res) => {
          if (!res.ok) {
            const text = await res.text();
            console.error("Error:", text); // log the plain text error
            return;
          }

          return res.json();
        })
        .then((data) => {
          if (!data) return;
          if (page === 1) {
            setPhotos(data.results || []);
          } else {
            setPhotos((prev) => [...prev, ...(data.results || [])]);
          }
        })
        .catch((err) => {
          console.error("Network or parsing error:", err);
        });
    }, 500);

    return () => clearTimeout(debouncing);
  }, [query, page]);

  const handleAnimationComplete = () => {
    console.log("Animation completed!");
  };

  return (
    <div className="w-full">
      {/* Sticky Searchbar */}
      <div className="flex justify-center items-center  sticky top-0 z-50 bg-[#090a0f]/90 backdrop-blur-md rounded-xl shadow">
        <Searchbar search={query} setSearch={setQuery} onSearch={setQuery} />
      </div>

      {/* If no query, show animated text */}
      {query === "" ? (
        <div className="text-white">
          <Blurtext
            text="Isn't this so cool?"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-[200px] font-bold leading-snug tracking-wide m-0 p-0"
          />
        </div>
      ) : (
        <div className="flex gap-1">
          {/* Left side - Images */}
          <div className="flex items-center justify-center min-h-[70vh]  w-[80%] mt-10">
            <div className="flex flex-col items-center w-full">
              <div className="ml-10 flex flex-wrap justify-center gap-7">
                {photos.map((photo) => (
                  <div className="w-[250px] h-[250px]" key={photo.id}>
                    <TiltedCard
                      imageSrc={photo.urls.small}
                      containerHeight="250px"
                      containerWidth="250px"
                      imageHeight="250px"
                      imageWidth="250px"
                      isSaved={savedImages.includes(photo.urls.small)}
                      onSave={() => toggleSaveImage(photo.urls.small)}
                    />
                  </div>
                ))}
              </div>

              {photos.length > 0 && (
                <div className="flex justify-center mt-9 pb-5">
                  <Button
                    variant="filled"
                    onClick={handleLoadMore}
                    color="teal"
                  >
                    Load More...
                  </Button>
                </div>
              )}
            </div>
          </div>
          {photos.length > 0 && (
            <Divider
              size={0.5}
              orientation="vertical"
              className="mt-12"
              color="gray"
            />
          )}

          <div className="w-[20%]">
            {/* Right side - Similar Images */}
            {photos.length > 0 && (
              <div className="w-full mt-10">
                <Similar
                  words={similarWords}
                  onWordClick={handleSimilarClick}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Images;
