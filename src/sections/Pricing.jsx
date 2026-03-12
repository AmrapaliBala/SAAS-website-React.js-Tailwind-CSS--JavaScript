import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "RS.100/yr",
    features: [
      "Access to basic AI tools",
      "Limited data analytics",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "RS.1999/yr",
    best: true,
    features: [
      "Everything in Basic",
      "Advanced AI features",
      "Real-time analytics",
      "Priority email support",
    ],
  },
  {
    name: "Enterprise",
    price: "RS.3000/yr",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "Custom integrations",
      "24/7 premium support",
    ],
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">

      <div className="container mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Pricing</h2>
          <p className="text-faded-blue mt-4">
            Choose the plan that's right for your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="relative rounded-3xl p-[2px] bg-gradient-to-r from-blue-500 to-purple-500">

              {/* inner card */}
              <div className="rounded-3xl bg-[#0b1220] p-8 h-full">

                {/* badge */}
                {plan.best && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-[#380480] via-[#C870D6] to-[#413B3A] text-white">
                    BEST VALUE
                  </span>
                )}

                <h3 className="text-xl font-semibold text-white">
                  {plan.name}
                </h3>

                <p className="text-4xl font-bold mt-4 text-white">
                  {plan.price}
                </p>

                <ul className="mt-8 space-y-4 text-gray-300">

                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-400"/>
                      {feature}
                    </li>
                  ))}

                </ul>

                <button className="mt-10 w-full py-3 rounded-full bg-gradient-to-r from-[#380480]/40 via-[#C870D6]/40 to-[#413B3A]/40 text-white font-medium hover:opacity-90 transition">
                  Choose Plan
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};