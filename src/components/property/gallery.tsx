"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { Dialog, DialogPanel } from "@/src/components/ui/dialog";

export function Gallery({ title, images }: { title: string; images: string[] }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);
  const grid = images.slice(0, 5);
  const multi = images.length > 1;

  function show(index: number, event: MouseEvent<HTMLButtonElement>) {
    opener.current = event.currentTarget;
    setCurrent(index);
    setOpen(true);
  }

  function advance(direction: number) {
    setCurrent((index) => (index + direction + images.length) % images.length);
  }

  if (!images.length) return null;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div className={"photo-grid" + (multi ? "" : " single")}>
        {grid.map((image, index) => (
          <button type="button" className={"photo-tile photo-" + index} key={image} aria-label={"Otwórz zdjęcie " + (index + 1)}
            onClick={(event) => show(index, event)}>
            <Image src={image} alt="" fill sizes={index === 0 ? "(max-width: 700px) 100vw, 58vw" : "(max-width: 700px) 50vw, 20vw"} preload={index === 0} />
            {index === 0 && <span className="photo-total"><Images size={17} /> Zobacz zdjęcia ({images.length})</span>}
          </button>
        ))}
      </div>
      <DialogPanel title={"Galeria: " + title} description="Użyj strzałek w lewo i w prawo, aby zmienić zdjęcie." variant="gallery"
        onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            advance(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="lightbox">
          <div className="lightbox-main">
            <Image src={images[current]} alt={title + " — zdjęcie " + (current + 1)} fill sizes="100vw" />
            {multi && <><button className="icon-btn gallery-prev" aria-label="Poprzednie zdjęcie" type="button" onClick={() => advance(-1)}><ChevronLeft size={25} /></button>
            <button className="icon-btn gallery-next" aria-label="Następne zdjęcie" type="button" onClick={() => advance(1)}><ChevronRight size={25} /></button></>}
          </div>
          <div className="lightbox-counter" aria-live="polite">{current + 1} / {images.length}</div>
          {multi && <div className="lightbox-thumbs" data-lenis-prevent>
            {images.map((image, index) => <button key={image} type="button" aria-label={"Zdjęcie " + (index + 1)} aria-pressed={index === current} onClick={() => setCurrent(index)}><Image src={image} alt="" fill sizes="86px" /></button>)}
          </div>}
        </div>
      </DialogPanel>
    </Dialog.Root>
  );
}
