import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const navLinks = [
    { href: "/", label: "Home", active: true },
    { href: "/sample-report", label: "Sample Report", active: false },
    { href: "/api-config", label: "API Config", active: false },
    { href: "/vin-search", label: "VIN Search", active: false },
    { href: "/about", label: "About Us", active: false },
  ];

  return (
    <header className="flex w-full items-center justify-between px-4 py-3">
      {/* Left Section: Logo + Navigation */}
      <div className="flex items-center gap-[91px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-12 w-10">
            <Image
              src="/assets/logo.svg"
              alt="Globe VIN Logo"
              fill
              className="object-contain"
            />
          </div>
          <span className="text-lg font-medium italic text-black font-poppins">
            Globe VIN
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-base font-normal tracking-tight transition-colors hover:text-black font-roboto ${link.active ? "text-black" : "text-[#919193]"
                }`}
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right Section: Customer Badge + Divider + Icons */}
      <div className="flex items-center gap-[13px]">
        {/* Customer Badge */}
        <div className="flex items-center gap-[10px] rounded-[87px] border border-[#c7c7c7] px-4 py-2">
          {/* Overlapping Customer Avatars */}
          <div className="flex items-center pr-[19px]">
            <div className="relative h-8 w-8 -mr-[19px]">
              <Image
                src="/assets/customer1.png"
                alt="Customer"
                fill
                className="rounded-full object-cover"
              />
            </div>
            <div className="relative h-8 w-8 -mr-[19px]">
              <Image
                src="/assets/customer2.png"
                alt="Customer"
                fill
                className="rounded-full object-cover"
              />
            </div>
            <div className="relative h-8 w-8 -mr-[19px]">
              <Image
                src="/assets/customer3.png"
                alt="Customer"
                fill
                className="rounded-full object-cover"
              />
            </div>
          </div>
          <span className="text-base font-normal text-black tracking-tight font-inter">
            10K+ Customers
          </span>
        </div>

        {/* Divider */}
        <div className="relative h-10 w-px">
          <Image
            src="/assets/divider.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-[7px]">
          {/* Search Button */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black transition-colors hover:bg-black/80"
            aria-label="Search"
          >
            <Image
              src="/assets/search-icon.svg"
              alt=""
              width={24}
              height={24}
            />
          </button>

          {/* User Button */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c7c7c7] bg-white transition-colors hover:bg-zinc-50"
            aria-label="User menu"
          >
            <Image src="/assets/user-icon.svg" alt="" width={24} height={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
