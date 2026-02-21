import { useState, useEffect } from "react";

const categories = [
  { name: "Mobile Phone", img: "https://i.ibb.co.com/tNDPYXX/i-Phone17-Pro.png" },
  { name: "Tablet", img: "https://i.ibb.co.com/Jw4FW3Vz/i-Pad10.png" },
  { name: "Laptop", img: "https://i.ibb.co.com/pvMqntF5/Samsung-Galaxy.png" }, 
  { name: "Airpods", img: "https://i.ibb.co.com/VpcfV4G9/Airpods-Min.png" },
  { name: "Wireless Headphone", img: "https://i.ibb.co.com/3mBP60Nj/Neckband-Min.png" }, 
  { name: "Wired Headphone", img: "https://i.ibb.co.com/k2xrQPZh/Wired-Headphone.png" },
  { name: "Headphone", img: "https://i.ibb.co.com/6LFJ66G/Overhead-Headphone.png" },
  { name: "Speakers", img: "https://i.ibb.co.com/39HLfbz7/JBLGO4.png" },
  { name: "Starlink", img: "https://i.ibb.co.com/sv3qbBCj/Web-Mokup.png" },
  { name: "Smart Pen", img: "https://i.ibb.co.com/qY5W9JKc/Stylus-Min.png" },
  { name: "Adapter", img: "https://i.ibb.co.com/N2pMz29q/adapter.png" },
  { name: "Cables", img: "https://i.ibb.co.com/GvvNHVB2/One-Plus-SUPERVOOC.png" },
  { name: "Power Bank", img: "https://i.ibb.co.com/VYWDJWwH/Baseus-Comet.png" }, 
  { name: "Hubs & Docks", img: "https://i.ibb.co.com/dskCPFz1/Hubs-Docs.png" },
  { name: "Wireless Charger",  img: "https://i.ibb.co.com/7dcgGnXx/Maxco-MW113.png" },
  { name: "Home Appliances", img: "https://i.ibb.co.com/9kBQkjBV/Gazi-Power.png" }, 
];

const FeaturedCategories = () => {
  const [showAll, setShowAll] = useState(false);
  const [isSmall, setIsSmall] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsSmall(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const visibleCategories = isSmall && !showAll ? categories.slice(0, 6) : categories;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 mb-10">
      <h2 className="text-2xl font-bold mb-6"> Featured <span className="bg-linear-to-r from-[#f0522d] via-[#f4801f] to-[#852df0] bg-clip-text text-transparent">  Categories </span> </h2>

      {/* Categories List */}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
        {visibleCategories.map((cat, idx) => (
          <div key={idx} className="flex flex-col items-center text-center">
            <img src={cat.img} className=" h-16 object-contain mb-2"  alt={cat.name}  />
            <span className="text-[0.8rem] text-[#424242] font-medium">{cat.name}</span>
          </div>
        ))}
      </div>

      {/* Toggle btn */}
      <div className="mt-4 text-center md:hidden">
        {!showAll ? (
          <button onClick={() => setShowAll(true)} className="text-black font-medium underline" >  See All Categories </button>
        ) : (
          <button onClick={() => setShowAll(false)} className="text-black font-medium underline" > Show Less Categories </button>
        )}
      </div>
    </div>
  );
};

export default FeaturedCategories;
