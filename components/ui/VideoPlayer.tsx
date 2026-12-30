"use client";

import { CldVideoPlayer } from "next-cloudinary";
import "next-cloudinary/dist/cld-video-player.css";

interface PortfolioVideoProps {
  id: string;
  src: string;
  cloudName: string;
  mainImage: string;
}

export default function PortfolioVideo({
  id,
  src,
  cloudName,
  mainImage,
}: PortfolioVideoProps) {
  if (src.startsWith("/portfolio/") || mainImage.startsWith("/portfolio/")) {
    return <video controls playsInline preload="none" src={(src.startsWith("/portfolio/") || src.startsWith("https://") ? src : `https://res.cloudinary.com/${cloudName}/video/upload/${src}.mp4`)} poster={(mainImage.startsWith("/portfolio/") || mainImage.startsWith("https://") ? mainImage : `https://res.cloudinary.com/${cloudName}/image/upload/${mainImage}`)} className="aspect-video w-full rounded-xl object-contain" />;
  }
  return (
    <div className="flex ">
      <div
        className="
          relative
          aspect-video
          w-full
          rounded-xl
          "
      >
        <CldVideoPlayer
          id={id}
          src={src}
          config={{ cloud: { cloudName } }}
          poster={mainImage}
         
          className="h-full w-full object-contain"
          colors={{
            base: "#3b1656",
            accent: "#3b1656",
          }}
          transformation={{
            videoCodec: "auto",
            quality: "auto",
          }}
        />
      </div>
    </div>
    
  );
}

