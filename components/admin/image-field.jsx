"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { StoredImage } from "./stored-image";

/** Reads a picked file, or rejects if the browser can't open it as a picture. */
function readImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => resolve({ file, url, width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`“${file.name}” couldn’t be opened. Use a JPG, PNG or WebP picture.`));
    };
    image.src = url;
  });
}

function fitAdvice(picked, spec) {
  if (picked.width < spec.width || picked.height < spec.height) {
    return `This picture is ${picked.width} x ${picked.height}, smaller than needed, so it may look soft.`;
  }
  const difference = Math.abs(picked.width / picked.height / (spec.width / spec.height) - 1);
  if (difference > 0.02) {
    return `This picture is ${picked.width} x ${picked.height}. The edges are cropped to fit, as shown.`;
  }
  return `This picture is ${picked.width} x ${picked.height}, a good fit.`;
}

export function ImageField({ spec, current, picked, onPick, error, setError, disabled }) {
  const input = useRef(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => picked && URL.revokeObjectURL(picked.url), [picked]);

  const choose = async (file) => {
    if (!file || disabled) return;
    try {
      onPick(await readImage(file));
      setError(null);
    } catch (reason) {
      setError(reason.message);
    }
  };

  const hasImage = picked || current;
  return (
    <div>
      <Label htmlFor="content-image">Picture</Label>
      <div
        className={cn("relative mt-1.5", dragging && "outline-3 outline-offset-2 outline-orange")}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          choose(event.dataTransfer.files[0]);
        }}
      >
        {hasImage ? (
          <StoredImage
            src={picked?.url ?? current}
            // Uploads are cropped to fill the frame, brands included.
            spec={picked ? { ...spec, contain: false } : spec}
            sizes="32rem"
            className={cn(spec.contain && "max-w-xs")}
          />
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={() => input.current.click()}
            className={cn(
              "flex w-full flex-col items-center justify-center gap-2 border border-dashed border-field bg-hall-light font-semibold hover:border-ink hover:bg-hall",
              spec.contain && "max-w-xs"
            )}
            style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
          >
            <ImagePlus aria-hidden className="size-6" />
            Choose a picture
          </button>
        )}
      </div>
      <input
        ref={input}
        id="content-image"
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-describedby="content-image-hint"
        disabled={disabled}
        onChange={(event) => {
          choose(event.target.files[0]);
          event.target.value = "";
        }}
      />
      {hasImage && (
        <Button variant="outline" className="mt-2" disabled={disabled} onClick={() => input.current.click()}>
          Change picture
        </Button>
      )}
      <p id="content-image-hint" className="mt-2 text-sm text-muted">
        {picked ? fitAdvice(picked, spec) : `Best size is ${spec.width} x ${spec.height} pixels.`}
      </p>
      {error && (
        <p role="alert" className="mt-1 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
