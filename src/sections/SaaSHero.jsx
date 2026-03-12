import { Mail, ArrowRight } from "lucide-react";

export const SaaSHero = () => {
  return (
   <section id="hero" className="relative py-32 overflow-hidden">
      {/* background glow */}
      <div className="absolute top-1/3 right-1/4 w-110 h-110 bg-[#C76C9C]/30 blur-3xl rounded-full" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="space-y-8 order-2 md:order-1">

            {/* headline */}
            <h1 className="text-xl md:text-3xl lg:text-5xl font-semibold leading-tight">
              Empowering businesses with <br />  
              intelligent automation{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                and real-time insights
              </span>
            </h1>

            {/* description */}
            <p className="text-white max-w-xl text-md md:text-lg">
              Power your workflows with AI to unlock faster insights, intelligent automation,
              and smarter decision-making
            </p>

            {/* email input */}
            <div className="flex items-center bg-[#380480]/50 rounded-full p-2 w-full max-w-md">

              {/* icon */}
              <Mail className="w-5 h-5 text-white ml-4 shrink-0" />

              <input
                type="email"
                placeholder="riya@gmail.com"
                className="flex-1 bg-transparent outline-none px-4 py-3 w-32 md:w-56 text-sm md:text-base text-[#DFC8BC] font-bold"
              />

              <button className="flex items-center gap-2 px-5 md:px-6 py-3 rounded-full bg-[#413B3A]/40 text-white text-sm md:text-base font-medium hover:opacity-90 transition z-1">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative order-1 md:order-2">
            <img
              src="/hero.png"
              alt="AI VR"
              className="relative w-lg lg:w-7xl object-cover"/>
          </div>

        </div>

      </div>

    </section>
  );
};