import {
  FaCloud,
  FaTools,
  FaHotel,
  FaUtensils,
} from "react-icons/fa";
import tally from "@/assets/products/tally.png";
import bizAnalyst from "@/assets/products/biz-analyst.png";
import labManagement from "@/assets/products/lab-management.png";

const logos = [
  { name: "Tally", image: tally, imageClass: "w-14" },
  { name: "Cloud", icon: FaCloud, color: "text-[#3498db]" },
  { name: "Biz Analyst", image: bizAnalyst, imageClass: "size-7 object-cover md:size-9" },
  { name: "ERP Vansale", icon: FaTools, color: "text-[#e67e22]" },
  { name: "Lab Management", image: labManagement, imageClass: "size-7 md:size-9" },
  { name: "Hotel Management", icon: FaHotel, color: "text-[#e84393]" },
  { name: "Restaurant Management", icon: FaUtensils, color: "text-[#f39c12]" },
];

function LogoStrip() {
  return (
    <section aria-label="Products" className="relative z-10 mt-1 mb-3 w-full px-3 py-3 sm:px-6 md:mt-2 md:mb-8 md:py-4 md:pr-20 lg:px-20">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id="logo-cutout" colorInterpolationFilters="sRGB">
            <feColorMatrix values="1 0 0 0 0
                                   0 1 0 0 0
                                   0 0 1 0 0
                                   -1.2 -0.4 -0.4 0 1.9" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>
      <ul className="grid grid-cols-12 gap-y-4 md:grid-cols-7 md:gap-x-3">
        {logos.map(({ name, image, imageClass, icon: Icon, color }) => (
          <li
            key={name}
            className="col-span-4 flex flex-col items-center gap-1 max-md:[&:nth-child(-n+4)]:col-span-3 md:col-span-1 md:gap-2 text-center text-[11px] font-semibold leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] md:text-xs lg:text-sm"
          >
            <span className="flex h-7 items-center justify-center md:h-9">
              {image ? (
                <img
                  src={image}
                  alt=""
                  className={imageClass}
                  style={{
                    filter: image === tally
                      ? "url(#logo-cutout) brightness(0) invert(1)"
                      : "url(#logo-cutout)",
                  }}
                />
              ) : (
                <Icon aria-hidden="true" className={`size-5 md:size-6 ${color}`} />
              )}
            </span>
            <span className="text-balance">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default LogoStrip;
