import { IconArrowRight, IconPhoto } from "@tabler/icons-react";
import { Link, useLocation } from "react-router-dom";
import GlitchText from "../Components/Logoname";
import { Button } from "@mantine/core";

type HeaderProps = {
  savedImages: string[];
};
function Header({ savedImages }: HeaderProps) {
  const location = useLocation();

  return (
    <div className="flex justify-between items-center p-7 w-full">
      {/* Left section: logo + text */}
      <Link to={"/"}>
        <div className="flex gap-3 items-center pl-5">
          <img src="space_logo.png" alt="" className="h-10 w-10" />

          <div className="max-w-[160px] sm:max-w-[200px] overflow-hidden">
            <GlitchText
              key={Date.now()}
              speed={5}
              enableShadows={true}
              enableOnHover={false}
              className="text-2xl sm:text-3xl leading-tight"
            >
              CosmoSnap
            </GlitchText>
          </div>
        </div>
      </Link>

      {/* Right section: bookmark */}

     {location.pathname !== "/save" && (
        <div className="flex gap-2 items-center pr-5">
          <Link to="/save" state={{ savedImages }}>
            <Button
              variant="light"
              leftSection={<IconPhoto size={14} />}
              rightSection={<IconArrowRight size={14} />}
            >
              Visit gallery
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default Header;
