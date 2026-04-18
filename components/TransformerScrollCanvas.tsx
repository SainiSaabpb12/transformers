"use client";

import { useEffect, useRef } from "react";
import { MotionValue } from "framer-motion";

export default function TransformerScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
}: {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${imageFolderPath}/${i}.jpg`;
      images.current.push(img);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (progress) => {
      const frameIndex = Math.floor(progress * (totalFrames - 1));
      const img = images.current[frameIndex];

      const canvas = canvasRef.current;
      if (!canvas || !img) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvas.width / canvas.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgAspect > canvasAspect) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgAspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgAspect;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}