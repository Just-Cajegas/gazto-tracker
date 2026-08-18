import Image from "next/image";
import Link from "next/link";

export default function Guide() {
  return (
    <section className="bg-white py-24 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        <div className="flex justify-center md:justify-end items-center order-2 md:order-1">
          <div className="w-[320px] md:w-[440px] lg:w-[480px] h-[250px] md:h-[350px] bg-gradient-to-br from-[#ffffff] via-[#ffffff] to-[#2487ff] rounded-[40px] relative flex items-center justify-center shadow-lg">
    
            <div className="absolute w-[85%] h-[160%] md:h-[180%]">
              <Image
                src="/phonemoqups.png"
                alt="Gazto Tracker Mobile Interface"
                fill
                className="object-contain object-center"
                priority
              />
            </div>
          </div>
        </div>

        <div className="space-y-12 order-1 md:order-2">
          <div className="space-y-4 text-left">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-black-600 tracking-wide uppercase">
              How It Works
            </span>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-black leading-tight tracking-tight">
              Manage Your Finances in <br /> 3 Simple Steps
            </h2>
            <p className="text-gray-500 max-w-[480px] text-lg">
              Its quick, easy, and stress-free to stay on top of your money — no technical skills required.
            </p>
          </div>

          <div className="space-y-10">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm">
                <span className="text-xl font-bold text-black">1</span>
              </div>
              <div className="flex-grow space-y-1.5">
                <h3 className="text-xl font-bold text-black">Create Your Free Account in Minutes</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[420px]">
                  Get started instantly and securely connect all your bank accounts and financial tools in one place.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm">
                <span className="text-xl font-bold text-black">2</span>
              </div>
              <div className="flex-grow space-y-1.5">
                <h3 className="text-xl font-bold text-black">See Smart Reports, Instantly</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[420px]">
                  Receive detailed, automated reports that help you understand your finances and make informed decisions effortlessly.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-200 shadow-sm">
                <span className="text-xl font-bold text-black">3</span>
              </div>
              <div className="flex-grow space-y-1.5">
                <h3 className="text-xl font-bold text-black">Track Spending & Stay on Budget</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[420px]">
                  Visualize your expenses, set clear budgets, and never lose track of where your money goes again.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full text-sm font-bold hover:opacity-80 transition shadow-lg"
            >
              Try it for Free →
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}