import { FaFacebookF, FaWhatsapp, FaYoutube, FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const TopNavber = () => {
  return (
    <div className="bg-white shadow-md">
      <div className="px-4 py-2 border-b text-[12px]">
        {/* Quran Verse: Always on top in mobile, center in desktop */}
        <div className="text-center md:hidden mb-2">
          <h1 className="font-bold text-1.5xl text-gray-800">
            পড়ো তোমার রবের নামে যিনি সৃষ্টি করেছেন
          </h1>
        </div>

        <div className="hidden md:flex items-center justify-between">
          {/* Left: Social Icons */}
          <div className="flex gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-blue-600 hover:scale-110 transition" />
            </a>
            <a
              href="https://wa.me/your-number"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="text-green-500 hover:scale-110 transition" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="text-red-600 hover:scale-110 transition" />
            </a>
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGoogle className="text-gray-700 hover:scale-110 transition" />
            </a>
          </div>

          {/* Center: Quran Verse */}
          <div className="text-center">
            <h1 className="font-medium text-gray-800 text-3xl">
              পড়ো তোমার রবের নামে যিনি সৃষ্টি করেছেন
            </h1>
          </div>

          {/* Right: Auth Buttons */}
          <div className="flex gap-2">
            <Link to="/login">
              <Button className="text-[12px]">লগইন</Button>
            </Link>
            <Link to="/register">
              <Button className="text-[12px]">রেজিস্ট্রেশন</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Bottom Row: Icons Left, Auth Right */}
        <div className="flex justify-between items-center md:hidden">
          {/* Left: Social Icons */}
          <div className="flex gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-blue-600 hover:scale-110 transition text-2xl" />
            </a>
            <a
              href="https://wa.me/your-number"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="text-green-500 hover:scale-110 transition" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="text-red-600 hover:scale-110 transition" />
            </a>
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGoogle className="text-gray-700 hover:scale-110 transition" />
            </a>
          </div>

          {/* Right: Auth Buttons */}
          <div className="flex gap-2">
            <Link to="/login">
              <Button className="text-[12px]">লগইন</Button>
            </Link>
            <Link to="/register">
              <Button className="text-[12px]">রেজিস্ট্রেশন</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNavber;
