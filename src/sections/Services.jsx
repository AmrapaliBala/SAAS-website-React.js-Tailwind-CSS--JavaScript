import { Brain,Headset,CircleCheckBig} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Innovative solutions",
    description:
      "Streamline processes and reduce manual tasks.",
  },
  {
    icon:Headset,
    title: "Customer centric approach",
    description:
      "Clear communication with the customer.",
  },
  {
    icon:CircleCheckBig,
    title: "Reliable solutions",
    description:
      "Anticipate trends and mitigate risks.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">

      <div className="container mx-auto px-6 md:px-10s">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-gray-100">
            Explore Our AI Services
          </h2>

          <p className="mt-4 text-md text-white font-semibold">
            Harness the power of AI to streamline workflows, gain faster insights, and make smarter decisions in real time.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-r from-[#380480]/40 via-[#C870D6]/40 to-[#413B3A]/40 rounded-2xl p-8 hover:border-purple-500/40 transition-all shadow-2xl">

              <div className="flex flex-col md:flex-row justify-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg mb-4">
                    <service.icon className="w-6 h-6 white" />
                </div>

                <h3 className="text-md md:text-2xl font-semibold mb-2">
                    {service.title}
                </h3>
              </div>

              <p className="text-white text-md">
                {service.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};