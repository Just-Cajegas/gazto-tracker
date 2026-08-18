"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { X } from "lucide-react";

export default function Hero() {
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpenVideo = () => {
    setShowVideo(true);
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <>
      <section className="relative text-center pt-5 pb-10 md:pb-20 px-4 bg-[radial-gradient(circle_at_96%_100%,#ffffff,#2487ff_0%,#ffffff_30%)] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-black text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold leading-[1.1] uppercase tracking-tight">
            TAKE CONTROL OF YOUR FINANCES
          </h1>
          <h2 className="text-black text-4xl md:text-6xl lg:text-[64px] font-extrabold relative z-0 mt-0">
            WITH{" "}
            <span className="bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              GAZTO TRACKER
            </span>
          </h2>
        </div>
        <p className="mt-2 text-gray-500 max-w-4xl mx-auto text-sm sm:text-base md:text-md lg:text-lg lg:whitespace-nowrap">
          Track expenses, manage budgets, and gain insights into your spending — all in one place.
        </p>

        <div className="my-4 sm:my-6 flex justify-center relative z-10">
          <div className="w-[90%] max-w-[340px] sm:max-w-[400px] md:max-w-none md:w-[650px] lg:w-[800px] h-auto aspect-[16/9] md:h-[260px] lg:h-[320px] relative">
            <Image
              src="/dashboard.png"
              alt="Dashboard Preview"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
        <div className="flex justify-center gap-3 sm:gap-4 mt-2 md:mt-4 relative z-20">
          <button
            onClick={() => router.push("/register")}
            className="bg-black text-white px-6 py-2.5 text-sm sm:text-base rounded-full font-bold hover:bg-gray-800 transition shadow-lg"
          >
            Try Now
          </button>

          <button
            onClick={() => router.push("/#features")}
            className="bg-white text-black px-6 py-2.5 text-sm sm:text-base rounded-full font-bold shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all active:scale-95"
          >
            Explore Features
          </button>
        </div>

        <div className="hidden sm:block absolute top-[60%] lg:top-[55%] left-2 md:left-6 lg:left-12 xl:left-20 bg-white shadow-xl rounded-2xl p-3 w-[160px] md:w-[200px] lg:w-[220px] text-left z-10">
          <div className="flex -space-x-2 mb-2">
            <div className="w-5 h-5 md:w-6 md:h-6 bg-gray-300 rounded-full border-2 border-white" />
            <div className="w-5 h-5 md:w-6 md:h-6 bg-gray-400 rounded-full border-2 border-white" />
            <div className="w-5 h-5 md:w-6 md:h-6 bg-gray-500 rounded-full border-2 border-white" />
          </div>
          <p className="text-[10px] md:text-xs text-gray-600 leading-relaxed">
            Stay on top of your finances without the stress. Our expense tracker is designed to help you manage spending.
          </p>
        </div>

        <button
          onClick={handleOpenVideo}
          className="hidden sm:flex absolute top-[60%] lg:top-[55%] right-2 md:right-6 lg:right-12 xl:right-20 w-[130px] md:w-[160px] lg:w-[180px] h-[90px] md:h-[110px] bg-gray-200 rounded-xl items-center justify-center shadow-lg z-10 hover:bg-gray-300 transition group"
        >
          <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-white text-sm ml-0.5">▶</span>
          </div>
        </button>

        <div className="flex sm:hidden justify-between gap-3 mt-6 px-1 relative z-10">
          <div className="bg-white shadow-xl rounded-2xl p-3 w-[48%] text-left">
            <div className="flex -space-x-2 mb-2">
              <div className="w-5 h-5 bg-gray-300 rounded-full" />
              <div className="w-5 h-5 bg-gray-400 rounded-full" />
              <div className="w-5 h-5 bg-gray-500 rounded-full" />
            </div>
            <p className="text-[10px] text-gray-600">
              Manage spending and make smarter decisions.
            </p>
          </div>

          <button
            onClick={handleOpenVideo}
            className="w-[48%] h-[80px] bg-gray-200 rounded-xl flex items-center justify-center shadow-lg hover:bg-gray-300 transition"
          >
            <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center">
              <span className="text-white text-xs ml-0.5">▶</span>
            </div>
          </button>
        </div>

      </section>

      {showVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={handleCloseVideo}
        >
          <div
            className="relative w-[90vw] max-w-4xl rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseVideo}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition"
            >
              <X size={16} />
            </button>
            
            <video
              ref={videoRef}
              src="/gaztotracker.mp4"
              controls
              autoPlay
              className="w-full h-auto max-h-[80vh] bg-black"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
}