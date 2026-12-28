import { CheckCircle2, FileText, GraduationCap, MapPin, ShieldCheck, Smartphone, Users } from "lucide-react";

export type SystemPreviewType =
  | "school-erp"
  | "hospital-hms"
  | "hrms-suite"
  | "cab-mobility"
  | "edtech-lms";

const FrameHeader = ({ title, compact = false }: { title: string; compact?: boolean }) => (
  <div className="bg-[#1B1D24] border-b border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px] font-mono">
    <div className="flex items-center gap-2 min-w-0">
      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-white/15" />
        <span className="w-2 h-2 rounded-full bg-white/15" />
        <span className="w-2 h-2 rounded-full bg-white/15" />
      </div>
      <span className="font-medium text-[#F2F2F2] truncate">{title}</span>
    </div>
    {!compact && <span className="text-[#9296A3] hidden sm:inline shrink-0">Preview</span>}
  </div>
);

const SystemPreviewFrame = ({
  type,
  compact = false,
}: {
  type: SystemPreviewType;
  compact?: boolean;
}) => {
  if (type === "hrms-suite") {
    return (
      <div className="rounded-lg border border-white/[0.09] bg-[#0C0E13] overflow-hidden shadow-soft-md">
        <FrameHeader title="prepx-hrms · Workforce & Payroll" compact={compact} />
        <div className={`p-4 space-y-3 ${compact ? "text-xs" : "sm:p-5 text-xs sm:text-sm"}`}>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Attendance</div>
              <div className="font-display font-semibold text-[#F2F2F2] mt-0.5 truncate">GPS + Bio</div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Approvals</div>
              <div className="font-display font-semibold text-[#F2F2F2] mt-0.5 truncate">Leaves &amp; OT</div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Payroll</div>
              <div className="font-display font-semibold text-[#A78BFA] mt-0.5 truncate">PF / ESIC</div>
            </div>
          </div>

          <div className="bg-[#111318] border border-white/[0.07] rounded-md divide-y divide-white/[0.06]">
            {[
              { dept: "Branch Staff Attendance", mode: "Shift Geo-Fence", status: "Verified" },
              { dept: "Field Visit Check-In", mode: "Mobile GPS Log", status: "Synced" },
              { dept: "Monthly Salary Ledger", mode: "Auto Payslips", status: "Export Ready" },
            ].map((row, idx) => (
              <div key={row.dept} className="px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Users className="w-3.5 h-3.5 text-[#9296A3] shrink-0" />
                  <span className="font-medium text-[#F2F2F2] truncate">{row.dept}</span>
                </div>
                {!compact && (
                  <span className="hidden sm:inline font-mono text-[11px] text-[#9296A3] truncate">{row.mode}</span>
                )}
                <span className={`font-mono text-[11px] shrink-0 ${idx === 0 ? "text-[#22D3EE]" : "text-[#C7CAD3]"}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "cab-mobility") {
    return (
      <div className="rounded-lg border border-white/[0.09] bg-[#0C0E13] overflow-hidden shadow-soft-md">
        <FrameHeader title="mobility-app · Booking & Dispatch" compact={compact} />
        <div className="p-4 sm:p-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#A78BFA]">
                <MapPin className="w-3 h-3" />
                <span>Live Ride Tracking</span>
              </div>
              <div className="font-display font-semibold text-xs sm:text-sm text-[#F2F2F2] mt-1">
                Passenger &amp; Driver Apps
              </div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#9296A3]">
                <ShieldCheck className="w-3 h-3 text-[#22D3EE]" />
                <span>Fare Engine</span>
              </div>
              <div className="font-display font-semibold text-xs sm:text-sm text-[#F2F2F2] mt-1">
                UPI &amp; Instant Receipts
              </div>
            </div>
          </div>
          <div className="bg-[#111318] border border-white/[0.07] rounded-md p-3 flex items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 font-medium text-[#C7CAD3] min-w-0">
              <Smartphone className="w-4 h-4 text-[#9296A3] shrink-0" />
              <span className="truncate">Android Play Store + Admin Dispatch Console</span>
            </div>
            <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "edtech-lms") {
    return (
      <div className="rounded-lg border border-white/[0.09] bg-[#0C0E13] overflow-hidden shadow-soft-md">
        <FrameHeader title="edtech-lms · Learning & Admissions" compact={compact} />
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Courses</div>
              <div className="font-display font-semibold text-xs text-[#F2F2F2] mt-0.5 truncate">Live Video</div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Students</div>
              <div className="font-display font-semibold text-xs text-[#F2F2F2] mt-0.5 truncate">Progress</div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Billing</div>
              <div className="font-display font-semibold text-xs text-[#A78BFA] mt-0.5 truncate">UPI Fees</div>
            </div>
          </div>
          <div className="bg-[#111318] border border-white/[0.07] rounded-md p-3 flex items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 font-medium text-[#C7CAD3] min-w-0">
              <GraduationCap className="w-4 h-4 text-[#9296A3] shrink-0" />
              <span className="truncate">LMS Web Portal + Mobile Student App</span>
            </div>
            <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "school-erp") {
    return (
      <div className="rounded-lg border border-white/[0.09] bg-[#0C0E13] overflow-hidden shadow-soft-md">
        <FrameHeader title="school-erp · Admissions & Fees" compact={compact} />
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Fee Counter</div>
              <div className="font-display font-semibold text-xs text-[#F2F2F2] mt-0.5 truncate">UPI + Cash</div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Teachers</div>
              <div className="font-display font-semibold text-xs text-[#F2F2F2] mt-0.5 truncate">Attendance</div>
            </div>
            <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
              <div className="text-[10px] font-mono text-[#9296A3] truncate">Academics</div>
              <div className="font-display font-semibold text-xs text-[#A78BFA] mt-0.5 truncate">Marksheets</div>
            </div>
          </div>
          <div className="bg-[#111318] border border-white/[0.07] rounded-md p-3 flex items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 font-medium text-[#C7CAD3] min-w-0">
              <FileText className="w-4 h-4 text-[#9296A3] shrink-0" />
              <span className="truncate">Admin Web + Teacher &amp; Parent Apps</span>
            </div>
            <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/[0.09] bg-[#0C0E13] overflow-hidden shadow-soft-md">
      <FrameHeader title="hospital-hms · OPD & Pharmacy" compact={compact} />
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
            <div className="text-[10px] font-mono text-[#9296A3] truncate">Reception</div>
            <div className="font-display font-semibold text-xs text-[#F2F2F2] mt-0.5 truncate">UHID Token</div>
          </div>
          <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
            <div className="text-[10px] font-mono text-[#9296A3] truncate">Pathology</div>
            <div className="font-display font-semibold text-xs text-[#F2F2F2] mt-0.5 truncate">PDF Reports</div>
          </div>
          <div className="bg-[#14161D] border border-white/[0.07] rounded-md p-2.5">
            <div className="text-[10px] font-mono text-[#9296A3] truncate">Pharmacy</div>
            <div className="font-display font-semibold text-xs text-[#A78BFA] mt-0.5 truncate">Batch &amp; GST</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemPreviewFrame;
