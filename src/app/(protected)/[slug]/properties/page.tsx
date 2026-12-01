import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { PropertyCard } from "./_components/property-card";

const properties = [
    {
        name: "Willow Creek Cottage",
        address: "214 Willow Creek Ln, Portland, OR 97205",
        contact: "+1 (503) 555-0142",
        initials: "WC",
        accent: "bg-[#e2ecdc] text-[#45634a]",
    },
    {
        name: "The Juniper Apartment",
        address: "8 Juniper St, Portland, OR 97209",
        contact: "+1 (503) 555-0186",
        initials: "JA",
        accent: "bg-[#f0e9d8] text-[#8a7041]",
    },
    {
        name: "Maple House",
        address: "61 Maple Ave, Beaverton, OR 97005",
        contact: "+1 (503) 555-0127",
        initials: "MH",
        accent: "bg-[#e5e9f1] text-[#59677f]",
    },
];

export default function PropertiesPage() {
    return (
        <main className="mx-auto max-w-360 px-5 py-8 sm:px-8 lg:px-10">
            <header className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-2 text-sm text-[#849087]">Your portfolio</p>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#234535] sm:text-[2rem]">
                        Properties
                    </h1>
                    <p className="mt-2 text-sm text-[#7c887e]">
                        Manage the places in your portfolio and keep their details up to date.
                    </p>
                </div>
                <p className="text-sm text-[#849087]">
                    <span className="font-semibold text-[#34473a]">{properties.length}</span>{" "}
                    properties
                </p>
            </header>

            <div className="grid gap-5">
                <section aria-label="Create a property">
                    <Button className="h-auto min-h-24 w-full justify-start gap-4 rounded-2xl border border-dashed border-[#cbd8c8] bg-[#f0f4ed] px-5 py-5 text-left text-[#315d43] shadow-none transition-colors hover:border-[#9eb49c] hover:bg-[#eaf0e7] sm:px-6">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#456b4c] shadow-sm">
                            <Plus aria-hidden="true" className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold">Add a property</span>
                            <span className="mt-1 block text-xs font-normal text-[#7b887e]">
                                Add a new place to your portfolio
                            </span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#78907a]" />
                    </Button>
                </section>

                <section aria-label="Property details" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {properties.map((property) => (
                        <PropertyCard key={property.name} {...property} />
                    ))}
                </section>
            </div>
        </main>
    );
}