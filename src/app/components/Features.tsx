import Image from "next/image";
import { 
  BarChart3, 
  Shield, 
  WifiOff, 
  Target, 
  MousePointerClick, 
  Zap 
} from "lucide-react";

export function Features() {
  return (
    <section id="features" className="bg-white py-16 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-black tracking-tight">
          Manage your money in one place.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 auto-rows-[180px]">
          
          <div className="md:col-span-7 md:row-span-2 bg-white rounded-3xl p-6 border border-gray-100 flex flex-col justify-between overflow-hidden hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
            <div>
              <div className="w-9 h-9 bg-neutral-50 rounded-lg flex items-center justify-center border border-gray-50 mb-3">
                <BarChart3 className="text-blue-600 w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-black">Smart Tracking</h3>
              <p className="text-sm text-gray-500">Auto-categorize every transaction</p>
            </div>
            
            <div className="mt-4 relative w-full h-full min-h-[160px]">
              <Image 
                src="/smarttracking.png" 
                alt="Smart Tracking Preview" 
                fill 
                className="object-contain object-bottom"
              />
            </div>
          </div>
          <div className="md:col-span-5 md:row-span-1 bg-white rounded-3xl p-6 border border-gray-100 flex justify-between items-center hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
            <div>
              <div className="w-9 h-9 bg-neutral-50 rounded-lg flex items-center justify-center border border-gray-50 mb-3">
                <Shield className="text-blue-600 w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-black">All Accounts</h3>
              <p className="text-xs text-gray-500">Debit, credit, and investments.</p>
            </div>
            
            <div className="relative w-20 h-14 mr-2">
              <div className="absolute inset-0 bg-red-500 rounded-xl -rotate-6 translate-x-[-15%] translate-y-[-10%] flex items-start p-2 text-white font-bold text-[7px]">
                BPI
              </div>
              <div className="absolute inset-0 bg-blue-600 rounded-xl rotate-6 shadow-sm flex flex-col items-center justify-center text-white p-1 z-10 scale-95 border border-white/10">
                <span className="font-bold text-[9px]">GCash</span>
                {/* Added value below GCash */}
                <span className="text-[7px] opacity-90 mt-0.5">PHP 6,700.00</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-2 md:row-span-1 bg-white rounded-3xl p-5 border border-gray-100 hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
             <WifiOff className="text-blue-600 w-5 h-5 mb-3" />
             <h3 className="text-sm font-bold text-black">Works Offline</h3>
             <p className="text-[11px] text-gray-500">Log anywhere.</p>
          </div>

          <div className="md:col-span-3 md:row-span-1 bg-white rounded-3xl p-5 border border-gray-100 flex flex-col justify-between hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
             <div>
                <Target className="text-blue-600 w-5 h-5 mb-2" />
                <h3 className="text-sm font-bold text-black">Set Goals</h3>
             </div>
             <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-2/3"></div>
             </div>
          </div>

          <div className="md:col-span-7 md:row-span-1 bg-blue-600 rounded-3xl p-6 flex justify-between items-center text-white hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-lg">
            <div className="max-w-[65%]">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                <MousePointerClick className="text-white w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Log in seconds</h3>
              <p className="text-blue-100 text-xs">Scan receipts or add expenses manually instantly.</p>
            </div>
            <div className="w-16 h-16 border border-dashed border-white/20 rounded-xl flex items-center justify-center">
               <Zap className="text-white/20 w-6 h-6" />
            </div>
          </div>

          <div className="md:col-span-5 md:row-span-1 bg-white rounded-3xl p-6 border border-gray-100 hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md">
            <div className="w-9 h-9 bg-neutral-50 rounded-lg flex items-center justify-center border border-gray-50 mb-3">
                <Zap className="text-blue-600 w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-black">Budgeting</h3>
            <p className="text-xs text-gray-500">Set limits and get alerts instantly.</p>
          </div>

        </div>
      </div>
    </section>
  );
}