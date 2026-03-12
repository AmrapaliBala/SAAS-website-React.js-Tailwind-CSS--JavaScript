const companies = ["discord", "paypal", "slack", "spotify", "youtube"];

export const Companies = () => {
  return (
    <section className="py-20">

      <div className="container mx-auto px-6 md:px-10">

        <h3 className="text-center text-lg md:text-5xl font-bold mb-12">
          Trusted by Industry Leaders
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6">

          {companies.map((company, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-xl flex flex-col items-center gap-2 text-center text-sm text-faded-blue hover:text-white transition-colors">
              {company}
              <img
                src={`/assets/logos/${company}.png`}
                width="100"
                height="60"
                alt={company}
                className="h-7 sm:h-10 w-auto ease-linear duration-300 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};