"use client";

import Image from "next/image";
import { useState } from "react";

export default function VINSearchForm() {
  const [vin, setVin] = useState("");

  const handleValidate = () => {
    if (vin.length === 17) {
      // Handle VIN validation logic
      console.log("Validating VIN:", vin);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (value.length <= 17) {
      setVin(value);
    }
  };

  const stats = [
    { value: "1M+", label: "Reports Delivered", color: "text-[#b69ad3]" },
    { value: "50+", label: "Data Sources", color: "text-[#764ba2]" },
    { value: "99.9%", label: "Accuracy Rate", color: "text-[#764ba2]" },
    { value: "24/7", label: "Customer Support", color: "text-[#764ba2]" },
  ];

  return (
    <section className="flex w-full flex-col items-center gap-12 py-24">
      {/* Heading */}
      <div className="flex w-[1512px] flex-col items-center gap-4 text-center leading-[1.2]">
        <h1 className="w-full font-poppins text-[84px] font-semibold text-[#0f172b]">
          Enter Vehicle Identification Number
        </h1>
        <p
          className="w-full font-roboto text-[42px] font-normal text-[#45556c]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          Get instant access to comprehensive vehicle history reports
        </p>
      </div>

      {/* Search Form and Stats */}
      <div className="flex w-full flex-col items-center gap-8">
        {/* Search Box */}
        <div className="flex h-[244px] w-full items-center justify-center rounded-2xl border border-[#dddddd] bg-[#f4f4f4]">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              {/* VIN Input */}
              <div className="relative h-14 w-[1048px] overflow-hidden rounded-full border border-[#b69ad3] bg-white/10">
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
                    onChange={handleInputChange}
                    className="w-[950px] bg-transparent font-roboto text-sm font-normal text-black placeholder:text-[#c3c3c3] focus:outline-none"
                    style={{ fontVariationSettings: "'wdth' 100" }}
                    maxLength={17}
                  />
                </div>
              </div>

              {/* Validate Button */}
              <button
                onClick={handleValidate}
                disabled={vin.length !== 17}
                className="relative flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#764ba2] px-10 py-[18px] font-roboto text-base font-normal text-white shadow-[2px_2px_10px_8px_rgba(118,75,162,0.3)] transition-all hover:bg-[#6a4391] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="absolute inset-0 shadow-[-2px_-2px_2px_0px_inset_rgba(255,255,255,0.4),2px_2px_2px_0px_inset_rgba(255,255,255,0.4)]" />
                <span style={{ fontVariationSettings: "'wdth' 100" }}>
                  Validate
                </span>
                <Image
                  src="/assets/search-icon-purple.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>
            </div>

            {/* Character Counter */}
            <p
              className="font-roboto text-sm font-normal leading-5 text-[#62748e]"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              {vin.length}/17 characters
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-[124px]">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex h-[54px] w-[243.5px] flex-col items-center gap-2.5 text-center"
            >
              <p
                className={`font-roboto text-base font-normal leading-6 ${stat.color}`}
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {stat.value}
              </p>
              <p
                className="w-full font-roboto text-sm font-medium leading-5 text-[#45556c]"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
