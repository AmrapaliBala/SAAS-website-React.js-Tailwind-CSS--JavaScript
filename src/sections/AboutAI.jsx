import { Zap } from "lucide-react";

const features = [
  {
    title: "Motto",
    description:
      "Our motto is to use AI for seameless results.",
    iconColor: "text-green-500",
    bgColor: "bg-[#413B3A]/20"
  },
  {
    title: "Vision",
    description:
      "Our vision is to empower businesses to innovate and grow through intelligent technology",
    iconColor: "text-indigo-500",
    bgColor: "bg-[#413B3A]/20"
  },
];

export const AboutAI = () => {
  return (
    <section id="about-ai" className="py-24 relative overflow-hidden">

      {/* glow */}
      <div className="absolute left-0 top-1/3 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* image */}
          <img
            src="/image.png"
            className="rounded-3xl object-cover w-full"/>

          {/* text */}
         <div>
                <h2 className="text-4xl font-bold mb-6">
                About Our Services
                </h2>

                <p className="text-faded-blue mb-10">
                    Supercharge your workflows with AI—unlock faster insights, automate tasks, 
                    and make smarter decisions instantly.
                </p>

                <div className="grid md:grid-cols-2 gap-6">

                    {features.map((item, idx) => (
                        <div key={idx} className="glass p-6 rounded-2xl">
                             <div className={`w-12 h-12 flex items-center justify-center ${item.bgColor} rounded-lg mb-4`}>
                                <Zap className={`${item.iconColor}`}/>
                             </div>
                             <h3 className="font-semibold mb-2">
                                {item.title}
                             </h3>

                            <p className="text-sm text-faded-blue">
                                {item.description}
                            </p>

                        </div>
                    ))}

                </div>

         </div>

        </div>

      </div>

    </section>
  );
};