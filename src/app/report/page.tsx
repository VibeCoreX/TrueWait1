import ReportForm from "@/components/ReportForm";

export default function ReportPage() {
  return (
    <div className="min-h-screen py-10 bg-grid">
      <div className="text-center mb-10 px-4 animate-fade-up">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF9F0A]/60 mb-4">
          Contribute
        </p>
        <h1 className="text-3xl font-black text-white/95 tracking-tight mb-3">
          Report a Wait
        </h1>
        <p className="text-white/45 text-sm max-w-sm mx-auto leading-relaxed">
          Help us map the truth. Tell us what the app predicted vs. what really happened.
        </p>
      </div>
      <ReportForm />
    </div>
  );
}
