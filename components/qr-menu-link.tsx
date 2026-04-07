"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import QRCode from "react-qr-code";

import { Button } from "@/components/ui/button";

function downloadSvgAsPng(svg: SVGElement, filename: string) {
  const clone = svg.cloneNode(true) as SVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  if (!clone.getAttribute("width")) clone.setAttribute("width", "512");
  if (!clone.getAttribute("height")) clone.setAttribute("height", "512");
  const svgString = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const w = img.naturalWidth || 512;
    const h = img.naturalHeight || 512;
    const canvas = document.createElement("canvas");
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      URL.revokeObjectURL(url);
      return;
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((pngBlob) => {
      URL.revokeObjectURL(url);
      if (!pngBlob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(pngBlob);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
    }, "image/png");
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

function downloadSvgFile(svg: SVGElement, filename: string) {
  const clone = svg.cloneNode(true) as SVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const svgString = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function QrMenuLink() {
  const [url, setUrl] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setUrl(`${window.location.origin}/menu`);
  }, []);

  const handleDownloadPng = useCallback(() => {
    const svg = wrapRef.current?.querySelector("svg");
    if (!svg) return;
    downloadSvgAsPng(svg, "qr-cafe-menu.png");
  }, []);

  const handleDownloadSvg = useCallback(() => {
    const svg = wrapRef.current?.querySelector("svg");
    if (!svg) return;
    downloadSvgFile(svg, "qr-cafe-menu.svg");
  }, []);

  if (!url) {
    return (
      <div
        className="flex size-52 items-center justify-center rounded-2xl border border-border bg-card"
        aria-hidden
      >
        <div className="size-40 animate-pulse rounded-lg bg-muted" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={wrapRef}
        className="rounded-2xl border border-border bg-card p-4 shadow-sm"
      >
        <QRCode value={url} size={192} level="M" className="h-48 w-48" />
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Scan to open menu
        </p>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-2 sm:flex-row sm:justify-center">
        <Button
          type="button"
          variant="outline"
          className="w-full sm:w-auto"
          onClick={handleDownloadPng}
        >
          Download PNG
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full sm:w-auto"
          onClick={handleDownloadSvg}
        >
          Download SVG
        </Button>
      </div>
    </div>
  );
}
