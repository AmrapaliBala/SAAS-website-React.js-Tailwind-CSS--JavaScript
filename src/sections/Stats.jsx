const stats = [
  { value: "200+", label: "AI Models Implemented" },
  { value: "150+", label: "Clients" },
  { value: "98%", label: "Uptime Guarantee" },
  { value: "2+", label: "Years of Operating" },
];

export const Stats = () => {
  return (
    <section className="py-20 relative">

      <div className="container mx-auto px-6 md:px-10">

        <h1 className="text-md md:text-4xl text-center font-semibold mb-8 text-white">Why choose us for your needs?</h1>
        {/* <div className="max-w-5xl mx-auto bg-[#0f172a] border border-border rounded-3xl px-12 py-10 flex flex-col md:flex-row text-center"> */}
        {/* <div className="max-w-5xl mx-auto bg-[#0f172a] border border-border rounded-3xl px-12 py-10 flex flex-wrap text-center"> */}
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#380480]/50 via-[#380480]/20 to-[#380480]/50 rounded-3xl px-12 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-center shadow-2xl">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center px-6 
              ${idx !== stats.length - 1 ? "md:border-r border-border" : ""}`}
              // className={`flex-1 flex flex-col items-center justify-center py-6 md:py-0 ${idx !== stats.length - 1 ? "md:border-r border-border" : ""}`}
             //className={`w-1/2 md:w-1/4 flex flex-col items-center justify-center py-6 ${idx !== stats.length - 1 ? "md:border-r border-border" : ""}`}
            >
              <h3 className="text-4xl font-bold text-white">
                {item.value}
              </h3>

              <p className="text-md font-semibold text-[#DFC8BC] mt-2">
                {item.label}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};
