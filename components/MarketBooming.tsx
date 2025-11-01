import Image from "next/image";

export default function MarketBooming() {
  const problems = [
    "Building a vehicle history platform from scratch costs $200K+ and takes 18+ months",
    "CARFAX API access requires huge volume commitments and enterprise contracts",
    "International data sources are nearly impossible to access independently",
    "Technical infrastructure and maintenance requires a full development team",
  ];

  const solutions = [
    "Complete white label platform ready in 24 hours - no coding required",
    "CARFAX integration already negotiated and included in your package",
    "Chinese and Japanese vehicle databases pre-integrated and ready to use",
    "Add unlimited local APIs through our flexible connector framework",
  ];

  return (
    <section className="mx-auto w-full max-w-[1872px] px-6 py-24">
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-center font-poppins text-[84px] font-medium leading-normal text-black">
          Vehicle History Market Booming
        </h2>

        {/* Comparison Cards */}
        <div className="flex w-full items-center justify-between gap-[21px]">
          {/* Problem Card */}
          <div className="h-[415px] w-[925px] shrink-0 overflow-hidden rounded-2xl border border-[#ed1c24]">
            <div className="flex h-full flex-col items-center gap-[31px] pt-12">
              <h3 className="w-[715px] font-poppins text-[32px] font-semibold leading-normal text-[#e22e2e]">
                The Problem Most Entrepreneurs Face
              </h3>
              <div className="flex w-[715px] flex-col gap-[30px]">
                {problems.map((problem, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="relative h-6 w-6 shrink-0">
                      <Image
                        src="/assets/icon-x.svg"
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p
                      className="text-center font-roboto text-base font-normal leading-normal text-[#151515]"
                      style={{ fontVariationSettings: "'wdth' 100" }}
                    >
                      {problem}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Solution Card */}
          <div className="h-[415px] w-[925px] shrink-0 overflow-hidden rounded-2xl border border-[#008f05]">
            <div className="flex h-full flex-col items-center gap-[31px] pt-12">
              <h3 className="w-[715px] font-poppins text-[32px] font-semibold leading-normal text-[#008f05]">
                Our Solution: Everything Ready On Day One
              </h3>
              <div className="flex w-[715px] flex-col gap-[30px]">
                {solutions.map((solution, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="relative h-6 w-6 shrink-0">
                      <Image
                        src="/assets/icon-check.svg"
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p
                      className="text-center font-roboto text-base font-normal leading-normal text-[#151515]"
                      style={{ fontVariationSettings: "'wdth' 100" }}
                    >
                      {solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
