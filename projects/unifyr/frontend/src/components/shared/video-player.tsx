"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export interface VideoPlayerProps {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  className?: string;
  rounded?: string;
}

export function VideoPlayer({
  src,
  poster,
  autoPlay = false,
  loop = true,
  muted = true,
  className,
  rounded = "rounded-3xl",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isMuted, setIsMuted] = useState(muted);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (autoPlay || isHovering) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
    }
  }, [autoPlay, isHovering]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <div
      className={cn(
        "group relative overflow-hidden bg-black",
        rounded,
        className,
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {!errored ? (
        <video
          ref={videoRef}
          poster={poster}
          loop={loop}
          muted={isMuted}
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
          onError={() => setErrored(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <div className="flex h-full min-h-[280px] w-full items-center justify-center bg-[#111111] text-sm text-slate-500">
          Video unavailable
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80" />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 text-white">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setIsMuted((prev) => !prev);
          }}
          className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            if (!videoRef.current) return;
            if (isPlaying) {
              videoRef.current.pause();
              setIsPlaying(false);
            } else {
              videoRef.current.play().then(() => setIsPlaying(true));
            }
          }}
          className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
