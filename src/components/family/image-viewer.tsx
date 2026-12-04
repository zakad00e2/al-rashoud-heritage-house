import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ArchiveImage = { src: string; title: string };

export function ImageViewer({
  images,
  selected,
  onClose,
}: {
  images: ArchiveImage[];
  selected: number | null;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(selected ?? 0);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    if (selected !== null) {
      setIndex(selected);
      setZoom(1);
    }
  }, [selected]);
  const move = (step: number) => {
    setIndex((current) => (current + step + images.length) % images.length);
    setZoom(1);
  };
  const image = images[index];
  if (!image) return null;
  return (
    <Dialog.Root
      open={selected !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="archive-overlay" data-lenis-prevent />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="archive-viewer"
          dir="rtl"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(-1);
            }
          }}
        >
          <div className="viewer-toolbar">
            <div className="min-w-0">
              <Dialog.Title className="truncate font-display text-sm">{image.title}</Dialog.Title>
              <p className="mt-1 text-sm opacity-70">
                {index + 1} / {images.length}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="viewer"
                size="icon"
                title="تكبير الصورة"
                aria-label="تكبير الصورة"
                disabled={zoom === 3}
                onClick={() => setZoom((v) => Math.min(3, v + 1))}
              >
                <Plus />
              </Button>
              <Button
                variant="viewer"
                size="icon"
                title="تصغير الصورة"
                aria-label="تصغير الصورة"
                disabled={zoom === 1}
                onClick={() => setZoom((v) => Math.max(1, v - 1))}
              >
                <Minus />
              </Button>
              <Dialog.Close asChild>
                <Button variant="viewer" size="icon" title="إغلاق العارض" aria-label="إغلاق العارض">
                  <X />
                </Button>
              </Dialog.Close>
            </div>
          </div>
          <div className={`viewer-image-area zoom-${zoom}`}>
            <img src={image.src} alt={image.title} />
          </div>
          <div className="viewer-navigation">
            <Button
              variant="viewer"
              size="icon"
              title="الصورة السابقة"
              aria-label="الصورة السابقة"
              onClick={() => move(-1)}
            >
              <ChevronRight />
            </Button>
            <span className="font-body">{image.title}</span>
            <Button
              variant="viewer"
              size="icon"
              title="الصورة التالية"
              aria-label="الصورة التالية"
              onClick={() => move(1)}
            >
              <ChevronLeft />
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
