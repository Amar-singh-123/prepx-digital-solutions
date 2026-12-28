const domains = [
  "Android & Flutter Apps",
  "Custom Business Software",
  "School & Coaching ERP",
  "Hospital & OPD Billing",
  "HRMS & Geo-Attendance",
  "Government Field Inspection",
  "Mining & Weighbridge Ops",
  "Dedicated Engineering Teams",
];

const TrustBar = () => (
  <section className="bg-card border-b border-border py-5 overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground shrink-0">
          Core Practice Areas
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-ink">
          {domains.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-4">
              {index > 0 && <span className="text-border" aria-hidden="true">/</span>}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TrustBar;
