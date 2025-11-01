import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      rating: "4.9",
      text: "The Japanese vehicle database is a goldmine. I focus exclusively on imported JDM cars and the data quality is incredible. My customers love getting authentic auction sheets and history from Japan.",
      name: "Mendela",
      role: "Doctor",
    },
    {
      rating: "4.9",
      text: "I launched my vehicle history business in Mexico using the local API integration. Within 6 months, I was doing $15K/month serving local dealers. The CARFAX integration for imported US cars sealed the deal.",
      name: "Mendela",
      role: "Doctor",
    },
    {
      rating: "4.9",
      text: "The Japanese vehicle database is a goldmine. I focus exclusively on imported JDM cars and the data quality is incredible. My customers love getting authentic auction sheets and history from Japan.",
      name: "Mendela",
      role: "Doctor",
    },
    {
      rating: "4.9",
      text: "I launched my vehicle history business in Mexico using the local API integration. Within 6 months, I was doing $15K/month serving local dealers. The CARFAX integration for imported US cars sealed the deal.",
      name: "Mendela",
      role: "Doctor",
    },
    {
      rating: "4.9",
      text: "The Japanese vehicle database is a goldmine. I focus exclusively on imported JDM cars and the data quality is incredible. My customers love getting authentic auction sheets and history from Japan.",
      name: "Mendela",
      role: "Doctor",
    },
  ];

  return (
    <section className="w-full overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-[2164px] px-6">
        <div className="flex flex-col items-center gap-5">
          <h2 className="text-center font-poppins text-[84px] font-medium leading-normal text-black">
            Real Franchisees, Real Results
          </h2>

          {/* Scrolling Testimonial Cards */}
          <div className="relative w-full overflow-x-auto pb-6">
            <div className="flex gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`shrink-0 rounded-lg border border-[#b9b9b9] bg-white p-10 ${
                    index % 2 === 0 ? "w-[555px]" : "w-[555px] self-start"
                  }`}
                  style={{
                    marginTop: index === 2 ? "0px" : index % 2 === 0 ? "39px" : "22px",
                  }}
                >
                  <div className="flex flex-col gap-[22px]">
                    {/* Header */}
                    <div className="flex flex-col gap-[18px]">
                      <div className="flex items-center justify-between">
                        <div className="relative h-[45px] w-[45px] overflow-hidden rounded-full">
                          <Image
                            src="/assets/testimonial-avatar.png"
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex items-center justify-center gap-0.5">
                          <span className="font-poppins text-sm tracking-wide text-white">
                            {testimonial.rating}
                          </span>
                          <div className="relative h-5 w-5">
                            <Image
                              src="/assets/star-icon.svg"
                              alt="Star"
                              fill
                              className="object-contain"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Testimonial Text */}
                      <p className="font-montserrat text-base font-normal leading-normal text-[#686868]">
                        {testimonial.text}
                      </p>
                    </div>

                    {/* Author */}
                    <div className="font-montserrat font-normal leading-normal text-[#313131]">
                      <p className="mb-0 font-poppins text-xl">{testimonial.name}</p>
                      <p className="text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
