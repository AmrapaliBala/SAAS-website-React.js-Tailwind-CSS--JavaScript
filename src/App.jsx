import { SaaSNavbar } from "@/layout/SaaSNavbar";
import { SaaSHero } from "@/sections/SaaSHero";
import { Stats } from "@/sections/Stats";
import { Companies } from "@/sections/Companies";
import { Services } from "@/sections/Services";
import { AboutAI } from "@/sections/AboutAI";
import { Pricing } from "@/sections/Pricing";
import { CTA } from "@/sections/CTA";
import { SaaSFooter } from "./layout/SaasFooter";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">

      <SaaSNavbar />
      <main>
        <SaaSHero />
        <Stats />
        <Companies />
        <Services />
        <AboutAI />
        <Pricing />
        <CTA />
        <SaaSFooter/>
      </main>

    </div>
  );
}

export default App;