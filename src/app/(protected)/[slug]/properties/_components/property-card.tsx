import { Building2, MapPin, Pencil, Phone } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface PropertyCardProps {
  name: string;
  address: string;
  contact: string;
  initials: string;
  accent: string;
}

export function PropertyCard({
  name,
  address,
  contact,
  initials,
  accent,
}: PropertyCardProps) {
  return (
    <article className="flex min-h-64 flex-col rounded-2xl border border-[#e9ece5] bg-white p-5 shadow-[0_2px_12px_rgb(30_57_38/3%)] transition-shadow hover:shadow-[0_8px_24px_rgb(30_57_38/8%)] sm:p-6">
      <div className="flex items-start gap-3">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-semibold ${accent}`}>
          {initials}
        </span>
        <div className="min-w-0 flex-1 pt-0.5">
          <h2 className="text-base font-semibold leading-6 text-[#263a2e]">{name}</h2>
          <p className="mt-1 text-xs text-[#89948a]">Property</p>
        </div>
        <Building2 aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#a2aaa1]" />
      </div>

      <dl className="mt-6 space-y-4 border-t border-[#eef0ea] pt-5">
        <div className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div className="min-w-0">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">
              Address
            </dt>
            <dd className="mt-1 text-sm leading-5 text-[#526055]">{address}</dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#829181]" />
          <div className="min-w-0">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-[#9aa39a]">
              Contact
            </dt>
            <dd className="mt-1 text-sm text-[#526055]">{contact}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-auto flex gap-2 pt-6">
        <Button className="flex-1 border-[#dfe5dc] text-[#41684b] hover:bg-[#f3f6f1]" variant="outline">
          View property
        </Button>
        <Button
          aria-label={`Edit ${name}`}
          className="border-[#dfe5dc] text-[#41684b] hover:bg-[#f3f6f1]"
          size="icon"
          variant="outline"
        >
          <Pencil aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
