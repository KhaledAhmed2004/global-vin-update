import Image from "next/image";

export default function CTASection() {
  return (
    <section className="mx-auto w-full max-w-[1872px] px-6 py-24">
      <div className="relative h-[731px] overflow-hidden rounded-xl">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          <Image
            src="/assets/cta-background.png"
            alt="Vehicle Dashboard"
            fill
            className="object-cover"
            style={{
              objectPosition: "center",
              transform: "scale(1.863) translateY(-24.6%)",
            }}
          />
        </div>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 rounded-xl bg-black/10" />

        {/* Content */}
        <div className="absolute left-[50px] top-[195px] flex w-[1271px] flex-col gap-4">
          {/* Heading and Description */}
          <div className="flex flex-col gap-[17px] text-white">
            <h2 className="w-[1177px] font-poppins text-[64px] font-semibold leading-[1.35]">
              Get Accurate Vehicle Reports{" "}
              <span className="italic">Instantly</span>
            </h2>
            <p
              className="w-[964px] font-roboto text-2xl font-normal leading-[1.35]"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              Search any VIN and access trusted global data instantly. Build
              your business and empower clients with reliable vehicle insights.
            </p>
          </div>

          {/* CTA Button */}
          <button className="relative flex h-14 w-fit items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#764ba2] px-10 py-[18px] font-roboto text-base font-normal text-white shadow-[2px_2px_10px_8px_rgba(118,75,162,0.3)] transition-all hover:bg-[#6a4391]">
            <span className="absolute inset-0 shadow-[-2px_-2px_2px_0px_inset_rgba(255,255,255,0.4),2px_2px_2px_0px_inset_rgba(255,255,255,0.4)]" />
            <span style={{ fontVariationSettings: "'wdth' 100" }}>
              Search VIN
            </span>
            <Image
              src="/assets/arrow-up-right.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
