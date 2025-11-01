"use client";

import Image from "next/image";
import { useState } from "react";

export default function Hero() {
  const [vin, setVin] = useState("");

  const handleSearch = () => {
    // Handle VIN search logic
    console.log("Searching VIN:", vin);
  };

  return (
    <section className="relative w-full bg-white px-6 pb-20 pt-10">
      {/* Hero Heading with Inline Car Image and CTAs */}
      <div className="mx-auto flex max-w-[1872px] items-end justify-between">
        {/* Main Heading with Inline Car */}
        <div className="relative h-[252px] w-[1131px]">
          <h1 className="font-poppins text-[84px] font-medium leading-normal text-black">
            Turn{" "}
            <span className="relative inline-block h-[105px] w-[265px] align-middle">
              <span className="absolute inset-0 overflow-hidden rounded-[205px] border border-black">
                <Image
                  src="/assets/hero-car-inline.png"
                  alt=""
                  fill
                  className="object-cover object-center"
                  style={{ transform: "scale(3.15) translateY(-100%)" }}
                />
              </span>
            </span>{" "}
            History Reports Into Your Revenue Stream
          </h1>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2">
          <button className="flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#764ba2] px-10 py-[18px] font-roboto text-base font-normal text-white shadow-[4px_2px_4px_0px_inset_rgba(255,255,255,0.6)] transition-all hover:bg-[#6a4391]">
            Star Free 14 Days Trial
            <Image
              src="/assets/arrow-up-right.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>
          <button className="flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-black bg-transparent px-10 py-[18px] font-roboto text-base font-normal text-black transition-all hover:bg-black/5">
            Watch 2 - Min Demo
          </button>
        </div>
      </div>

      {/* Background Car Image Section */}
      <div className="relative mx-auto mt-16 h-[480px] max-w-[1872px] overflow-hidden rounded-3xl bg-black">
        <Image
          src="/assets/hero-car-bg.png"
          alt="Vehicle"
          fill
          className="object-cover"
          priority
        />

        {/* VIN Search - Positioned at bottom center */}
        <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 items-start gap-2">
          <div className="relative h-14 w-[507px] overflow-hidden rounded-full border border-white bg-white/10 backdrop-blur-sm">
            <div className="absolute left-8 top-4 flex items-center gap-1">
              <Image
                src="/assets/search-icon-white.svg"
                alt=""
                width={24}
                height={24}
              />
              <input
                type="text"
                placeholder="Enter 17-digit VIN (e.g., 1HGBH41JXMN109186)"
                value={vin}
                onChange={(e) => setVin(e.target.value)}
                className="w-[420px] bg-transparent font-roboto text-sm font-normal text-white placeholder:text-[#c3c3c3] focus:outline-none"
                style={{ fontVariationSettings: "'wdth' 100" }}
              />
            </div>
          </div>
          <button
            onClick={handleSearch}
            className="relative flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#764ba2] px-10 py-[18px] font-roboto text-base font-normal text-white shadow-[2px_2px_10px_8px_rgba(118,75,162,0.3)] transition-all hover:bg-[#6a4391]"
          >
            <span className="absolute inset-0 shadow-[-2px_-2px_2px_0px_inset_rgba(255,255,255,0.4),2px_2px_2px_0px_inset_rgba(255,255,255,0.4)]" />
            Search VIN
            <Image
              src="/assets/arrow-up-right.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>
        </div>

        {/* Description with Avatars - Bottom */}
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {/* Overlapping Avatars */}
          <div className="flex items-center pr-5">
            <div className="relative -mr-5 h-16 w-16">
              <Image
                src="/assets/hero-avatar1.png"
                alt=""
                fill
                className="rounded-full object-cover"
              />
            </div>
            <div className="relative -mr-5 h-16 w-16">
              <Image
                src="/assets/hero-avatar2.svg"
                alt=""
                fill
                className="object-cover"
              />
            </div>
          </div>
          <p className="w-[366px] font-roboto text-base font-normal leading-[1.4] text-black">
            Launch your branded vehicle history business in 24 hours with our
            complete white label solution. CARFAX integration, global databases,
            and unlimited earning potential.
          </p>
        </div>
      </div>
    </section>
  );
}
