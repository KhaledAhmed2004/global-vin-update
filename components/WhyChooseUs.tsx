import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <section className="mx-auto w-full max-w-[1872px] px-6 py-24">
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-center font-poppins text-[84px] font-medium leading-normal text-black">
          Why Choose Us
        </h2>

        {/* Cards Grid */}
        <div className="flex w-full items-center justify-between gap-[21px]">
          {/* Left Tall Card */}
          <div className="relative h-[744px] w-[610px] shrink-0 overflow-hidden rounded-xl">
            <Image
              src="/assets/why-data-transparency.png"
              alt="Trusted Data Transparency"
              fill
              className="object-cover blur-[10px]"
            />
            <div className="absolute bottom-[12px] left-[12px] flex w-[502px] flex-col gap-2 leading-normal text-white">
              <h3 className="font-poppins text-[32px] font-semibold">
                Trusted Data Transparency
              </h3>
              <p
                className="font-roboto text-base font-medium"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                Give your customers verified accident, mileage, and ownership
                data from global and Chinese databases all under your own brand.
              </p>
            </div>
          </div>

          {/* Middle Column - Two Stacked Cards */}
          <div className="flex h-[744px] w-[610px] shrink-0 flex-col gap-6">
            {/* Top Card */}
            <div className="relative h-[360px] w-full overflow-hidden rounded-lg">
              <Image
                src="/assets/why-global-network.png"
                alt="Verified Global Network"
                fill
                className="object-cover blur-[15px]"
              />
              <div className="absolute bottom-[12px] left-[12px] flex w-[502px] flex-col gap-2 leading-normal text-white">
                <h3 className="font-poppins text-[32px] font-semibold">
                  Verified Global Network
                </h3>
                <p
                  className="font-roboto text-base font-medium"
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  Access trusted data from CARFAX, AutoCheck, Chinese databases,
                  and local registries all unified for accuracy.
                </p>
              </div>
            </div>

            {/* Bottom Card */}
            <div className="relative h-[360px] w-full overflow-hidden rounded-lg">
              <Image
                src="/assets/why-franchise-support.png"
                alt="Expert Franchise Support"
                fill
                className="object-cover blur-[15px]"
              />
              <div className="absolute bottom-[12px] left-[12px] flex w-[502px] flex-col gap-2 leading-normal text-white">
                <h3 className="font-poppins text-[32px] font-semibold">
                  Expert Franchise Support
                </h3>
                <p
                  className="font-roboto text-base font-medium"
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  Get full support, training, and infrastructure from an
                  international network of automotive data professionals and
                  tech partners.
                </p>
              </div>
            </div>
          </div>

          {/* Right Tall Card */}
          <div className="relative h-[744px] w-[610px] shrink-0 overflow-hidden rounded-xl">
            <Image
              src="/assets/why-business-decisions.png"
              alt="Smart Business Decisions"
              fill
              className="object-cover blur-[10px]"
            />
            <div className="absolute bottom-[12px] left-[12px] flex w-[502px] flex-col gap-2 leading-normal text-white">
              <h3 className="font-poppins text-[32px] font-semibold">
                Smart Business Decisions
              </h3>
              <p
                className="font-roboto text-base font-medium"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                Make data-driven decisions with comprehensive vehicle history
                reports that empower buyers and sellers alike.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
