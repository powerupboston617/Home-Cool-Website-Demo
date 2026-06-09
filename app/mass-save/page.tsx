import EstimateButton from "@/components/sections/EstimateButton";
import { massSaveContent } from "@/lib/content";

export const metadata = {
  title: "Mass Save",
  description:
    "Learn about the Mass Save energy efficiency program, rebates, 0% HEAT Loan, heat pumps, and income-eligible programs available in Massachusetts.",
};

export default function MassSavePage() {
  return (
    <div className="section">
      <div className="container max-w-4xl">
        {/* Custom generated premium image for energy efficiency / heat pump focus */}
        <div className="relative mb-8 aspect-[16/7] rounded-2xl overflow-hidden border border-border">
          <img src="/images/cooling-mini-split.jpg" alt="Modern high-efficiency ductless mini-split heat pump system in a contemporary home" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <div className="text-accent-ice text-sm font-semibold tracking-widest mb-1">MASS SAVE • HEAT PUMPS</div>
            <div className="text-white text-3xl md:text-4xl font-semibold tracking-tight">Energy Efficiency That Pays</div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4">Mass Save</h1>

        <div className="prose prose-neutral dark:prose-invert max-w-none mb-10 text-[15px]">
          <p>{massSaveContent.intro}</p>
        </div>

        <h2 className="font-semibold text-xl mb-4">Key Features of Mass Save</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {massSaveContent.features.map((f, i) => (
            <div key={i} className="card p-6">
              <div className="font-semibold mb-1.5">{i + 1}. {f.title}</div>
              <p className="text-muted text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>

        <h2 className="font-semibold text-xl mb-4">Goals of Mass Save</h2>
        <ul className="space-y-4 mb-10">
          {massSaveContent.goals.map((g, i) => (
            <li key={i} className="card p-5">
              <div className="font-medium">{g.title}</div>
              <div className="text-muted text-sm mt-1">{g.body}</div>
            </li>
          ))}
        </ul>

        <p className="text-muted mb-6 max-w-2xl">{massSaveContent.closing}</p>

        <EstimateButton className="btn btn-primary">
          Get a Free Estimate
        </EstimateButton>
      </div>
    </div>
  );
}
