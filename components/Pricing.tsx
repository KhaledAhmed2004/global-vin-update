import Image from "next/image";

export default function Pricing() {
  const pricingTiers = [
    {
      name: "Per-Report Sales",
      price: "$24.99",
      period: "/month",
      icon: "/assets/layers-three-icon.svg",
      iconBg: "bg-[#764ba2]",
      features: [
        "Vehicle history reports",
        "You set your retail price",
        "Instant digital delivery",
        "75% profit margin typical",
      ],
      featured: false,
      checkIcon: "/assets/checkmark-icon.svg",
    },
    {
      name: "Dealer Packages",
      price: "$24.99",
      period: "/month",
      icon: "/assets/layers-three-icon.svg",
      iconBg: "bg-[#764ba2]",
      features: [
        "Monthly subscriptions",
        "Bulk report credits",
        "Recurring revenue",
        "Customer retention",
      ],
      featured: false,
      checkIcon: "/assets/checkmark-icon.svg",
    },
    {
      name: "API Access",
      price: "$14.99",
      period: "/month",
      icon: "/assets/layers-two-icon.svg",
      iconBg: "bg-white",
      features: [
        "Per API call pricing",
        "Serve car listing sites",
        "Integrate dealer tools",
        "Scale volume business",
      ],
      featured: true,
      checkIcon: "/assets/checkmark-white-icon.svg",
    },
    {
      name: "White Label Resale",
      price: "$24.99",
      period: "/month",
      icon: "/assets/layers-three-icon.svg",
      iconBg: "bg-[#764ba2]",
      features: [
        "Resell to other B2B",
        "Create subfranchisees",
        "Enterprise partnerships",
        "Compound income",
      ],
      featured: false,
      checkIcon: "/assets/checkmark-icon.svg",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[1536px] px-6 py-24">
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-center font-poppins text-[84px] font-medium leading-normal text-black">
          Pricing List
        </h2>

        {/* Pricing Cards Grid */}
        <div className="flex w-full max-w-[1280px] items-start justify-center gap-8 px-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative flex w-full flex-1 flex-col overflow-hidden rounded-[20px] ${
                tier.featured
                  ? "bg-[#1d1d1d] text-white"
                  : "border border-[#c5c5c5] bg-white"
              }`}
            >
              {/* Featured Background */}
              {tier.featured && (
                <>
                  <div className="pointer-events-none absolute -left-8 -top-64 h-[1609px] w-[1502px] opacity-50">
                    <Image
                      src="/assets/pricing-bg.svg"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                  {/* Best Value Badge */}
                  <div className="absolute right-6 top-2 flex h-[50px] w-[50px] flex-col items-center justify-center">
                    <Image
                      src="/assets/star-badge.svg"
                      alt=""
                      width={50}
                      height={50}
                      className="absolute"
                    />
                    <p className="relative z-10 font-['Plus_Jakarta_Sans'] text-[10px] font-bold leading-tight text-black">
                      Best
                      <br />
                      Value
                    </p>
                  </div>
                </>
              )}

              {/* Header */}
              <div className="relative flex flex-col items-center gap-6 px-8 pt-8">
                <div className="flex flex-col items-center gap-4">
                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-3xl ${tier.iconBg}`}
                  >
                    <Image
                      src={tier.icon}
                      alt=""
                      width={24}
                      height={24}
                      className={tier.featured ? "invert-0" : "invert"}
                    />
                  </div>
                  {/* Plan Name */}
                  <h3
                    className={`text-center font-['Plus_Jakarta_Sans'] text-xl font-semibold leading-[30px] ${
                      tier.featured ? "text-white" : "text-black"
                    }`}
                  >
                    {tier.name}
                  </h3>
                </div>
                {/* Price */}
                <p
                  className={`text-center font-roboto ${
                    tier.featured ? "text-white" : "text-black"
                  }`}
                >
                  <span className="text-[32px] font-semibold leading-[60px] tracking-tight" style={{ fontVariationSettings: "'wdth' 100" }}>
                    {tier.price}
                  </span>
                  <span className="text-lg font-semibold" style={{ fontVariationSettings: "'wdth' 100" }}>
                    {tier.period}
                  </span>
                </p>
              </div>

              {/* Features */}
              <div className="flex flex-col gap-4 px-8 pb-10 pt-8">
                {tier.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-2">
                    <div className="h-6 w-6 shrink-0">
                      <Image
                        src={tier.checkIcon}
                        alt=""
                        width={24}
                        height={24}
                        className="rounded-xl"
                      />
                    </div>
                    <p
                      className={`font-roboto text-base font-medium leading-6 ${
                        tier.featured ? "text-white" : "text-black"
                      }`}
                      style={{ fontVariationSettings: "'wdth' 100" }}
                    >
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="relative px-8 pb-8">
                <button
                  className={`w-full rounded-full px-[18px] py-5 font-['Plus_Jakarta_Sans'] text-base font-semibold leading-6 transition-all ${
                    tier.featured
                      ? "bg-white text-[#080808] shadow-sm hover:bg-gray-100"
                      : "border border-[#d2d2d2] bg-transparent text-black hover:bg-gray-50"
                  }`}
                >
                  Get started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
