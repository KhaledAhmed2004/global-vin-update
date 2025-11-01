import Image from "next/image";

export default function DataSources() {
  const dataSources = [
    {
      icon: "/assets/carfax-canada.svg",
      title: "🇺🇸 CARFAX USA",
    },
    {
      icon: "/assets/carfax-canada.svg",
      title: "🇨🇦 CARFAX Canada",
    },
    {
      icon: "/assets/china-auto.svg",
      title: "🇨🇳 China Auto Database",
    },
    {
      icon: "/assets/japan-registry.svg",
      title: "🇯🇵 Japan Vehicle Registry",
    },
    {
      icon: "/assets/custom-api.svg",
      title: "🔌 Custom API Support",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[1872px] px-6 py-24">
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-center font-poppins text-[84px] font-medium leading-normal text-black">
          Our Trusted Data Sources
        </h2>
        <div className="flex w-full items-center gap-[18px] overflow-x-auto">
          {dataSources.map((source, index) => (
            <div
              key={index}
              className="h-[330px] w-[360px] shrink-0 overflow-hidden rounded-lg border border-[#c9c9c9] bg-white"
            >
              <div className="flex h-full flex-col items-center gap-[29px] pt-[26px]">
                <div className="relative h-[220px] w-[220px] overflow-hidden">
                  <Image
                    src={source.icon}
                    alt={source.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <p
                  className="text-center font-roboto text-[28px] font-medium leading-normal text-black"
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  {source.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
