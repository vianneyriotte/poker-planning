"use client";

import { useState, useEffect } from "react";

const FAKE_BRANDS = [
  "CatExpress",
  "MeowWeez",
  "PurrMart",
  "WhiskersDirect",
  "KittyShop Pro",
  "FelineFresh",
  "PawDeals",
  "CatNip & Co",
];

const FAKE_SLOGANS = [
  "Les meilleures croquettes bio en ligne !",
  "Rejoignez + 40M de chats heureux",
  "-50% sur les arbres a chat",
  "Livraison gratuite des 29,99 EUR",
  "Le ronronnement garanti ou rembourse",
  "Adoptez le style felin",
  "Votre chat le vaut bien",
  "Offre speciale : 2 jouets achetes = 1 offert",
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function CatAdUnit({ width, height, className }: { width: number; height: number; className?: string }) {
  const [seed] = useState(() => Math.floor(Math.random() * 10000));
  const [brand] = useState(() => randomItem(FAKE_BRANDS));
  const [slogan] = useState(() => randomItem(FAKE_SLOGANS));
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm ${className ?? ""}`}>
      {/* Fake ad badge */}
      <div className="absolute top-1 right-1 z-10 flex items-center gap-0.5 rounded bg-white/80 px-1 py-0.5 text-[9px] text-gray-400 backdrop-blur-sm">
        <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
        </svg>
        Ad
      </div>
      <img
        src={imgError
          ? `https://placecats.com/${width}/${height}`
          : `https://cataas.com/cat?width=${width}&height=${height}&_=${seed}`
        }
        alt="Cute cat ad"
        width={width}
        height={height}
        className="w-full object-cover"
        style={{ height: `${height}px` }}
        onError={() => setImgError(true)}
      />
      <div className="p-2">
        <p className="text-xs font-bold text-gray-700">{brand}</p>
        <p className="text-[10px] text-gray-500">{slogan}</p>
      </div>
    </div>
  );
}

export function CatAdsSidebar() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="hidden xl:flex flex-col gap-4 w-72 shrink-0">
      <CatAdUnit width={300} height={250} />
      <CatAdUnit width={300} height={200} />
      <CatAdUnit width={300} height={280} />
    </div>
  );
}

export function CatAdsBanner() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="flex gap-4 justify-center flex-wrap">
      <CatAdUnit width={336} height={180} className="w-full sm:w-auto sm:flex-1 max-w-sm" />
      <CatAdUnit width={336} height={180} className="w-full sm:w-auto sm:flex-1 max-w-sm" />
    </div>
  );
}
