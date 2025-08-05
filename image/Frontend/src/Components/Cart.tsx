import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import Showcard from "./Showcard";
import { myAxios } from "../Connector/Axios";

type CartProps = {
  savedImages: string[];
  setSavedImages: React.Dispatch<React.SetStateAction<string[]>>;
};

function Cart({ savedImages, setSavedImages }: CartProps) {
  // ✅ Fetch saved images on page load
  useEffect(() => {
    myAxios.get("/all").then((res) => {
      const urls = res.data.map((img: any) => img.url);
      setSavedImages(urls);
    });
  }, []);

  // ✅ Remove from DB and UI
  const handleUnsave = async (url: string) => {
    try {
      const res = await myAxios.get("/all");
      const saved = res.data;
      const imageToDelete = saved.find((img: any) => img.url === url);
      if (!imageToDelete) return;
      await myAxios.delete(`/delete/${imageToDelete.id}`);
      setSavedImages((prev) => prev.filter((item) => item !== url));
    } catch (err) {
      console.error("Error deleting image:", err);
    }
  };

  return (
    <div>
      <Link to={"/"}>
        <Button
          variant="subtle"
          size="md"
          className="my-15 ml-15"
          leftSection={<IconArrowLeft size={18} />}
        >
          Back
        </Button>
      </Link>

      <div className="grid grid-cols-4 gap-4">
        {savedImages.length === 0 ? (
          <div className="text-center col-span-4 text-lg text-gray-300">
            No images saved.
          </div>
        ) : (
          savedImages.map((url, index) => (
            <Showcard
              key={index}
              imageUrl={url}
              onUnsave={handleUnsave}
              isSaved={true}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Cart;
