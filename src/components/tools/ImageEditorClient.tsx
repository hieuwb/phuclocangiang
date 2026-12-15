'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  ImagePlus,
  Maximize2,
  Minimize2,
  Move,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';

type FramePresetId = 'landscape-4-3' | 'portrait-3-4' | 'square-1-1' | 'wide-16-9';
type FitOption = 'contain' | 'cover';
type BgOption = '#FFFFFF' | '#F5F7FB' | '#0B214B';

interface FramePreset {
  id: FramePresetId;
  width: number;
  height: number;
  label: { en: string; vi: string };
  ratioText: string;
}

const FRAME_PRESETS: FramePreset[] = [
  {
    id: 'landscape-4-3',
    width: 1200,
    height: 900,
    ratioText: '4:3 (1200×900)',
    label: {
      en: 'Hero / Product / Gallery',
      vi: 'Hero / Sản phẩm / Thư viện',
    },
  },
  {
    id: 'portrait-3-4',
    width: 900,
    height: 1200,
    ratioText: '3:4 (900×1200)',
    label: {
      en: 'Hero Portrait / Orchard',
      vi: 'Ảnh dọc Hero / Vườn xoài',
    },
  },
  {
    id: 'square-1-1',
    width: 1080,
    height: 1080,
    ratioText: '1:1 (1080×1080)',
    label: {
      en: 'About Strip / Square Card',
      vi: 'Ảnh vuông / Giới thiệu',
    },
  },
  {
    id: 'wide-16-9',
    width: 1600,
    height: 900,
    ratioText: '16:9 (1600×900)',
    label: {
      en: 'Wide Banner / Video Cover',
      vi: 'Banner rộng / Bìa Video',
    },
  },
];

function drawFramedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  fitMode: FitOption,
  bgColor: BgOption,
  zoom: number,
  offsetXRatio: number,
  offsetYRatio: number,
) {
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const imgW = img.naturalWidth || img.width;
  const imgH = img.naturalHeight || img.height;
  if (!imgW || !imgH) return;

  const baseScale =
    fitMode === 'contain'
      ? Math.min(canvasWidth / imgW, canvasHeight / imgH)
      : Math.max(canvasWidth / imgW, canvasHeight / imgH);

  const drawW = imgW * baseScale * zoom;
  const drawH = imgH * baseScale * zoom;

  const x = (canvasWidth - drawW) / 2 + offsetXRatio * canvasWidth;
  const y = (canvasHeight - drawH) / 2 + offsetYRatio * canvasHeight;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, x, y, drawW, drawH);
}

export function ImageEditorClient() {
  const { locale, t } = useLanguage();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originOffsetX: number;
    originOffsetY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    originOffsetX: 0,
    originOffsetY: 0,
  });

  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>('product-image');
  const [presetId, setPresetId] = useState<FramePresetId>('landscape-4-3');
  const [fitMode, setFitMode] = useState<FitOption>('contain');
  const [bgColor, setBgColor] = useState<BgOption>('#FFFFFF');
  const [zoom, setZoom] = useState<number>(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const activePreset =
    FRAME_PRESETS.find((item) => item.id === presetId) ?? FRAME_PRESETS[0];

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      setLoadedImage(img);
      setFileName(file.name.replace(/\.[^.]+$/, '') || 'edited-image');
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      URL.revokeObjectURL(objectUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      loadFile(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      loadFile(file);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = activePreset.width;
    canvas.height = activePreset.height;

    if (!loadedImage) {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    drawFramedImage(
      ctx,
      loadedImage,
      canvas.width,
      canvas.height,
      fitMode,
      bgColor,
      zoom,
      offset.x,
      offset.y,
    );
  }, [loadedImage, activePreset, fitMode, bgColor, zoom, offset]);

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!loadedImage) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      originOffsetX: offset.x,
      originOffsetY: offset.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStateRef.current.active) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx = (event.clientX - dragStateRef.current.startX) / rect.width;
    const dy = (event.clientY - dragStateRef.current.startY) / rect.height;

    setOffset({
      x: dragStateRef.current.originOffsetX + dx,
      y: dragStateRef.current.originOffsetY + dy,
    });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleResetTransform = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleDownloadWebp = () => {
    if (!loadedImage) return;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = activePreset.width;
    exportCanvas.height = activePreset.height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    drawFramedImage(
      ctx,
      loadedImage,
      exportCanvas.width,
      exportCanvas.height,
      fitMode,
      bgColor,
      zoom,
      offset.x,
      offset.y,
    );

    exportCanvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `${fileName}-${activePreset.id}.webp`;
        anchor.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      'image/webp',
      0.92,
    );
  };

  return (
    <div className="bg-[#FFFFFF] py-10 text-[#0E1B33] lg:py-14">
      <Container>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B214B] hover:text-[#9E7B2F] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'vi' ? 'Quay về Trang chủ' : 'Back to Home'}</span>
          </Link>

          <Link
            href="/studio"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-3.5 py-2 text-xs font-bold text-[#0B214B] transition-colors hover:border-[#C9A24B]"
          >
            <span>
              {locale === 'vi' ? 'Mở Sanity Studio (/studio)' : 'Open Sanity Studio'}
            </span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <EditorialHeading
          as="h1"
          title={
            locale === 'vi'
              ? 'Công Cụ Căn Chỉnh & Cắt Khung Ảnh Chuẩn Web'
              : 'Interactive Image Framing & Crop Tool'
          }
          subtitle={
            locale === 'vi'
              ? 'Tải ảnh từ máy, chọn kích thước khung chuẩn website, kéo vị trí hoặc lấy trọn ảnh không cắt rồi tải xuống định dạng WebP dung lượng nhẹ.'
              : 'Upload any photo, pick a website frame ratio, drag/zoom or fit uncropped, and export a crisp WebP ready for Sanity Studio.'
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Canvas Stage */}
          <div className="lg:col-span-7">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-4 sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                <span className="font-bold text-[#0B214B]">
                  {activePreset.ratioText} — {t(activePreset.label)}
                </span>
                {loadedImage ? (
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Move className="h-3.5 w-3.5 text-[#9E7B2F]" aria-hidden="true" />
                    {locale === 'vi'
                      ? 'Kéo trực tiếp trên ảnh để di chuyển vị trí'
                      : 'Drag directly on preview to reposition'}
                  </span>
                ) : null}
              </div>

              <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-2">
                {loadedImage ? (
                  <canvas
                    ref={canvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    style={{
                      aspectRatio: `${activePreset.width} / ${activePreset.height}`,
                    }}
                    className={`max-h-[520px] w-auto max-w-full touch-none rounded-lg border border-[#DCE3EE]/70 ${
                      isDragging ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-[#C9A24B]/60 bg-[#F5F7FB] px-6 py-12 text-center transition-colors hover:border-[#0B214B] cursor-pointer"
                  >
                    <ImagePlus className="h-10 w-10 text-[#0B214B]" aria-hidden="true" />
                    <div className="text-sm font-extrabold text-[#0B214B] sm:text-base">
                      {locale === 'vi'
                        ? 'Nhấn để chọn ảnh hoặc kéo thả ảnh vào đây'
                        : 'Click to upload or drag & drop an image'}
                    </div>
                    <p className="text-xs text-[#475569]">
                      JPG, PNG, WebP (ảnh gốc không gửi lên server, xử lý ngay trên trình duyệt)
                    </p>
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>
          </div>

          {/* Right: Controls */}
          <div className="space-y-6 rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-6 lg:col-span-5">
            {/* Upload Button */}
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#0B214B] bg-[#FFFFFF] px-4 py-2.5 text-sm font-bold text-[#0B214B] transition-colors hover:bg-[#0B214B] hover:text-white cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {loadedImage
                    ? locale === 'vi'
                      ? 'Chọn ảnh khác'
                      : 'Choose Another Image'
                    : locale === 'vi'
                      ? 'Tải ảnh từ máy tính'
                      : 'Upload Image'}
                </span>
              </button>
            </div>

            {/* Frame Ratio Presets */}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B214B]">
                {locale === 'vi' ? '1. Chọn kích thước khung web' : '1. Frame Ratio'}
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FRAME_PRESETS.map((preset) => {
                  const selected = preset.id === presetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPresetId(preset.id)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#0B214B] bg-[#0B214B] text-white'
                          : 'border-[#DCE3EE] bg-[#FFFFFF] text-[#0E1B33] hover:border-[#C9A24B]'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{preset.ratioText}</div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          selected ? 'text-white/85' : 'text-[#475569]'
                        }`}
                      >
                        {t(preset.label)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fit Mode */}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B214B]">
                {locale === 'vi' ? '2. Kiểu hiển thị trong khung' : '2. Fit Mode'}
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setFitMode('contain');
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    fitMode === 'contain'
                      ? 'border-[#0B214B] bg-[#0B214B] text-white'
                      : 'border-[#DCE3EE] bg-[#FFFFFF] text-[#0E1B33] hover:border-[#C9A24B]'
                  }`}
                >
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Trọn ảnh (Không cắt)' : 'Full Image'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFitMode('cover');
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    fitMode === 'cover'
                      ? 'border-[#0B214B] bg-[#0B214B] text-white'
                      : 'border-[#DCE3EE] bg-[#FFFFFF] text-[#0E1B33] hover:border-[#C9A24B]'
                  }`}
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Phủ kín khung' : 'Fill Frame'}</span>
                </button>
              </div>
            </div>

            {/* Background Color (for Contain padding) */}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B214B]">
                {locale === 'vi' ? '3. Màu nền viền khung' : '3. Canvas Background'}
              </div>
              <div className="mt-2.5 flex items-center gap-2.5">
                {(
                  [
                    { color: '#FFFFFF', label: locale === 'vi' ? 'Trắng' : 'White' },
                    { color: '#F5F7FB', label: locale === 'vi' ? 'Xám xanh nhạt' : 'Cool Tint' },
                    { color: '#0B214B', label: locale === 'vi' ? 'Xanh navy' : 'Navy' },
                  ] as const
                ).map((item) => {
                  const selected = bgColor === item.color;
                  return (
                    <button
                      key={item.color}
                      type="button"
                      onClick={() => setBgColor(item.color)}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#0B214B] ring-2 ring-[#C9A24B]'
                          : 'border-[#DCE3EE]'
                      } bg-[#FFFFFF] text-[#0E1B33]`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#DCE3EE]"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Zoom & Reset */}
            <div>
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0B214B]">
                <span>
                  {locale === 'vi' ? '4. Thu phóng' : '4. Zoom'}: {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleResetTransform}
                  className="inline-flex items-center gap-1 text-[11px] font-bold normal-case text-[#9E7B2F] hover:text-[#0B214B] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Căn giữa lại' : 'Reset'}</span>
                </button>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.02"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#0B214B] cursor-pointer"
              />
            </div>

            {/* Export WebP Button */}
            <button
              type="button"
              disabled={!loadedImage}
              onClick={handleDownloadWebp}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F4AF12] px-5 py-3.5 text-sm font-extrabold text-[#0B214B] transition-colors hover:bg-[#D9990C] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === 'vi'
                  ? `Tải ảnh WebP (${activePreset.ratioText})`
                  : `Download WebP (${activePreset.ratioText})`}
              </span>
            </button>

            <p className="text-xs leading-relaxed text-[#475569]">
              {locale === 'vi'
                ? 'Mẹo: Ngoài công cụ này, trong Sanity Studio (/studio) khi đăng Sản phẩm, Tin tức hoặc Ảnh Trang Chủ, bạn cũng có thể bấm trực tiếp biểu tượng cây bút trên ảnh để tự cắt (Crop) và chọn tâm điểm (Hotspot).'
                : 'Tip: Inside Sanity Studio (/studio), you can also click the edit icon on any image to crop & set its focal hotspot directly.'}
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
