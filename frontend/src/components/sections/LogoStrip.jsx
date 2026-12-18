import { motion as Motion, useReducedMotion } from "framer-motion";
import { FaCloud, FaHotel, FaUtensils } from "react-icons/fa";
import erpVansale from "@/assets/products/erp-vansale.png";
import tally from "@/assets/products/tally.png";
import bizAnalyst from "@/assets/products/biz-analyst.png";
import labManagement from "@/assets/products/lab-management.png";

const products = [
  { name: "Cloud", icon: FaCloud, color: "#3498db" },
  { name: "Restaurant Management", icon: FaUtensils, color: "#f39c12" },
  { name: "ERP Vansale", image: erpVansale, preserveColors: true },
  { name: "Hotel Management", icon: FaHotel, color: "#e84393" },
  { name: "Biz Analyst", image: bizAnalyst },
  { name: "Tally", image: tally },
  { name: "Lab Management", image: labManagement },
];

export default function LogoStrip() {
  const reduced = useReducedMotion();

  return (
    <section aria-label="Products" className="relative z-10 overflow-hidden bg-[#e7e7e7] py-3">
      <Motion.div
        className="flex w-max min-w-full bg-inherit motion-reduce:w-full"
        animate={{ x: reduced ? 0 : ["0%", "-50%"] }}
        transition={{ duration: reduced ? 0 : 45, repeat: reduced ? 0 : Infinity, ease: "linear" }}
      >
        {(reduced ? [0] : [0, 1]).map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex min-w-[100vw] shrink-0 items-center justify-evenly motion-reduce:min-w-0 motion-reduce:flex-wrap">
            {products.map((product) => (
              <li key={product.name} className="flex items-center gap-3 whitespace-nowrap px-6 py-3 text-xs uppercase tracking-[0.22em] text-slate-600 md:px-8 md:text-[13px]">
                {product.image ? (
                  <img src={product.image} alt="" className={`h-8 w-auto max-w-20 object-contain ${product.preserveColors ? "" : "mix-blend-multiply"}`} />
                ) : (
                  <product.icon aria-hidden="true" size={30} color={product.color} />
                )}
                {product.name}
              </li>
            ))}
          </ul>
        ))}
      </Motion.div>
    </section>
  );
}
