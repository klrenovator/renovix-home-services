import { emergencyService, getEmergencyServiceCopy } from "@/data/emergency-service";

export function EmergencyServiceSection({ service, lang }: { service: string; lang: string }) {
  if (!emergencyService.services.some((item) => item === service)) return null;
  const copy = getEmergencyServiceCopy(lang);
  return (
    <section className="section section-surface" aria-labelledby="emergency-service-title">
      <div className="container-app">
        <div className="card p-6 sm:p-8">
          <h2 id="emergency-service-title" className="text-xl font-bold text-navy">{copy.title}</h2>
          <p className="mt-3 text-sm leading-6 text-secondary">{copy.availability}</p>
          <p className="mt-3 text-sm leading-6 text-secondary">{copy.fees}</p>
          {service === "electrical" && <p className="mt-3 text-sm leading-6 text-secondary">{copy.electrical}</p>}
          <p className="mt-3 text-sm leading-6 text-secondary">{copy.safety}</p>
        </div>
      </div>
    </section>
  );
}
