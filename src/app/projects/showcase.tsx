"use client";

import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

export type ShowcaseImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export function ProjectShowcase({ images }: { images: ShowcaseImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const active = images[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + images.length) % images.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (images.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <div className="showcase-grid">
        {images.map((image, position) => (
          <button
            key={image.src}
            type="button"
            className="showcase-thumbnail"
            aria-haspopup="dialog"
            aria-label={`Enlarge screenshot: ${image.caption}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setIndex(position);
              dialog.current?.showModal();
            }}
          >
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />
            <span>{image.caption}<Maximize2 size={17} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="showcase-dialog"
        aria-label="Project screenshots"
        onClose={() => opener.current?.focus()}
        onKeyDown={handleKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="showcase-dialog-inner">
          <div className="showcase-toolbar">
            <p aria-live="polite">{index + 1} of {images.length} · {active.caption}</p>
            <button type="button" aria-label="Close screenshots" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <Image src={active.src} alt={active.alt} width={active.width} height={active.height} unoptimized />
          {images.length > 1 && (
            <div className="showcase-controls">
              <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><ArrowLeft size={22} aria-hidden="true" /></button>
              <button type="button" aria-label="Next screenshot" onClick={() => step(1)}><ArrowRight size={22} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
