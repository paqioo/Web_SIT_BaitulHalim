// From Uiverse.io by oneMoreYeti - https://uiverse.io/oneMoreYeti/witty-warthog-6
// MIT License, Copyright (c) arshshaikh06, arshshaikh06 (Arsh Shaikh), oneMoreYeti (oneMoreYeti)
"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";

const units = [
  {
    name: "TKIT",
    fullName: "Taman Kanak-Kanak Islam Terpadu",
    desc: "Membina keceriaan dan pondasi keimanan anak usia dini.",
    href: "/unit/tkit",
    color: "#e9c46a",
  },
  {
    name: "SDIT",
    fullName: "Sekolah Dasar Islam Terpadu",
    desc: "Membangun kecerdasan spiritual dan intelektual dasar.",
    href: "/unit/sdit",
    color: "#2a9d8f",
  },
  {
    name: "SMPIT",
    fullName: "Sekolah Menengah Pertama Islam Terpadu",
    desc: "Membentuk kemandirian dan kepemimpinan akhlak mulia.",
    href: "/unit/smpit",
    color: "#264653",
  },
];

export default function UnitSekolah() {
  const [activeUnit, setActiveUnit] = useState<string | null>(null);
  const paletteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeUnit) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!paletteRef.current?.contains(event.target as Node)) {
        setActiveUnit(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activeUnit]);

  const handleCardClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    unitName: string,
  ) => {
    const isCoarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const isStacked = window.matchMedia("(max-width: 767px)").matches;

    if (!isCoarse || isStacked) return;

    if (activeUnit !== unitName) {
      event.preventDefault();
      setActiveUnit(unitName);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#068ec5]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#068ec5]">
            Unit Pendidikan
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1a1a2e] sm:text-4xl">
            Jenjang Sekolah SIT Baitul Halim
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#64748b]">
            Kami menawarkan jenjang pendidikan lengkap mulai dari usia dini hingga sekolah menengah pertama.
          </p>
        </div>

        <div className="unit-palette mt-16" ref={paletteRef}>
          {units.map((unit) => (
            <Link
              key={unit.name}
              href={unit.href}
              className={`unit-palette__card${activeUnit === unit.name ? " is-active" : ""}`}
              style={{ backgroundColor: unit.color }}
              onClick={(event) => handleCardClick(event, unit.name)}
            >
              <div className="unit-palette__content">
                <span className="unit-palette__badge">{unit.name}</span>
                <h3 className="unit-palette__title">{unit.fullName}</h3>
                <p className="unit-palette__description">{unit.desc}</p>
                <span className="unit-palette__link">
                  Kunjungi Halaman Unit <ArrowUpRight size={15} weight="bold" />
                </span>
              </div>
              <span className="unit-palette__arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
