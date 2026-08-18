import { Target, Users } from 'lucide-react';
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-[#fdfdfd] py-12 px-4 md:py-16 md:px-6 lg:px-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="flex flex-col gap-8 md:pr-10">
          <div className="space-y-3">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest block">
              About Us
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-black leading-tight max-w-[500px]">
              Building the Future of Digital Payments
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-[480px]">
              Our platform offers a range of tools designed to streamline financial workflows, enhance security, and scale operations effortlessly, all within an intuitive and modern interface.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-[0_10px_30px_rgb(0,0,0,0.03)] flex flex-col gap-4 relative">
              <div className="absolute top-6 right-6 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 pr-16 mt-3">
                <h3 className="text-xl font-bold text-black mb-1.5">
                  Secure & Reliable
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We use industry-leading encryption and security protocols to ensure your data is safe.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-[0_10px_30px_rgb(0,0,0,0.03)] flex flex-col gap-4 relative">
              <div className="absolute top-6 right-6 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 pr-16 mt-3">
                <h3 className="text-xl font-bold text-black mb-1.5">
                  Global Support
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Our dedicated support team is available around the clock across all borders.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center relative">
          <div className="w-full max-w-[500px] aspect-square relative group">
            <Image
              src="/aboutpic.png" 
              alt="Digital Payments App Preview"
              fill
              priority
              className="object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
}