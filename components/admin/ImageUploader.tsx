"use client";

import { useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import { UploadCloud, ImageIcon, X } from "lucide-react";

const GALLERY_IMAGES = [
  "/images/google/photo-1.jpg",
  "/images/google/photo-2.jpg",
  "/images/google/photo-3.jpg",
  "/images/google/photo-4.jpg",
  "/images/google/photo-5.jpg",
];

export default function ImageUploader({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const readFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) readFile(file);
  };

  return (
    <div>
      {label && <p className="mb-1.5 text-xs font-semibold text-navy/70">{label}</p>}
      <div className="flex items-start gap-3">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-navy/10 bg-navy/5">
          {value ? (
            <Image src={value} alt="Önizleme" fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-navy/25">
              <ImageIcon size={26} />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-4 text-center transition ${
              isDragging ? "border-red bg-red/5" : "border-navy/20 hover:border-navy/40"
            }`}
          >
            <UploadCloud size={20} className="text-navy/40" />
            <p className="text-xs font-medium text-navy/60">
              Sürükleyip bırakın veya <span className="text-red">tıklayarak seçin</span>
            </p>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) readFile(file);
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => setShowGallery((v) => !v)}
            className="text-xs font-semibold text-navy/60 underline decoration-dotted hover:text-red"
          >
            Mevcut galeriden seç
          </button>
        </div>
      </div>

      {showGallery && (
        <div className="mt-3 flex flex-wrap gap-2 rounded-xl border border-navy/10 p-3">
          {GALLERY_IMAGES.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                onChange(src);
                setShowGallery(false);
              }}
              className="relative h-14 w-14 overflow-hidden rounded-lg border-2 border-transparent transition hover:border-red"
            >
              <Image src={src} alt="Galeri görseli" fill className="object-cover" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowGallery(false)}
            aria-label="Kapat"
            className="flex h-14 w-14 items-center justify-center rounded-lg border border-navy/10 text-navy/40 hover:text-red"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
