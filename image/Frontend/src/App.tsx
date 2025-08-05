


import "./App.css";
import Header from "./Head/Header";
import { MantineProvider } from "@mantine/core";
import Images from "./Image/Images";
import "@mantine/core/styles.css";
import Particles from "./Head/Particles";
import Blurtext from "./Components/Blurtext";
import Cart from "./Components/Cart";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";

function App() {
  const [photos, setPhotos] = useState<any[]>([]);
const [query, setQuery] = useState<string>("");

  const [savedImages, setSavedImages] = useState<string[]>([]);
  return (
    <div className="relative bg-[radial-gradient(ellipse_at_bottom,_#1b2735_0%,_#090a0f_100%)] min-h-screen text-white m-0 p-0 overflow-hidden">
      {/* Particles background */}
      <div className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-0">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* Main content with routing */}
      <MantineProvider>
        <div className="relative z-10">
          <Header savedImages={savedImages} />

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Blurtext />
                    <Images
  savedImages={savedImages}
  setSavedImages={setSavedImages}
  photos={photos}
  setPhotos={setPhotos}
  query={query}
  setQuery={setQuery}
/>

                </>
              }
            />
            <Route path="/save" element={<Cart savedImages={savedImages} setSavedImages={setSavedImages} />} />
          </Routes>
        </div>
      </MantineProvider>
    </div>
  );
}

export default App;
