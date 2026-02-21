import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Calculator, Truck, RefreshCcw, Tag, Headphones } from "lucide-react";

const sliderImages = [
  "https://i.ibb.co/HpLhSv6x/Galaxy-S25.png",
  "https://i.ibb.co/GQFLMKXt/i-Phone.png",
  "https://i.ibb.co/HL4J6cyd/i-Pad-Pro.png",
  "https://i.ibb.co/1Ygqz5v1/Mac-mini-M4-9450.png",
  "https://i.ibb.co/pjwZ6v9Z/Philips.png",
  "https://i.ibb.co/Y7sWPv0z/Mac-Book.png",
  "https://i.ibb.co/9HnQ5Fgb/Starlink.png",
  "https://i.ibb.co/qFFFwVN9/Evolis-Primacy.png",
];

const features = [
  { icon: Calculator, color: "text-purple-500", label: "36 Months EMI" },
  { icon: Truck, color: "text-yellow-500", label: "Fastest Home Delivery" },
  { icon: RefreshCcw, color: "text-green-500", label: "Exchange Facility" },
  { icon: Tag, color: "text-red-500", label: "Best Price Deals" },
  { icon: Headphones, color: "text-orange-500", label: "After-Sales Service" },
];

const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 border">
        {/* Carousel (2/3 width) */}
        <div className="md:col-span-2 relative h-full">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
            }}
            loop
            className="rounded-lg overflow-hidden h-full"
          >
            {sliderImages.map((src, idx) => (
              <SwiperSlide key={idx}>
                <img
                  src={src}
                  alt={`Slide ${idx + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Prev Button */}
          <button className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10">
            <span className="text-black text-lg">‹</span>
          </button>
          <button className="custom-next absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10">
            <span className="text-black text-lg">›</span>
          </button>
        </div>

        {/* Side Banners (1/3 width) */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-4 w-full h-full">
          <img src="https://i.ibb.co/fd8hfxzN/Care-Banner.png" alt="Care Banner" className="w-full h-full object-cover rounded-lg" />
          <img src="https://i.ibb.co/n8CPv3fs/PHILIPS1.png"alt="Philips Banner"  className="w-full h-full object-cover rounded-lg" />
        </div>
      </div>

      {/* Service Feature Bar */}
      <div className="bg-[#FAFAFA] rounded-lg border border-[#dededec1] grid grid-cols-2 md:grid-cols-5 gap-4 px-6 py-4">
        {features.map((f, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <f.icon className={f.color} />
            <span className="font-medium">{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
