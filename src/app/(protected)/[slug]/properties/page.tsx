import { PropertyCard } from "./_components/property-card";
import CreatePropertyForm from "./_components/create-property-form";
import PropertyList from "./_components/property-card-list";
import PropertiesCount from "./_components/properties-count";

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
               <PropertiesCount/>
            </header>

            <div className="grid gap-5">
                <section aria-label="Create a property">
                   <CreatePropertyForm/>
                </section>

                <section aria-label="Property details" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <PropertyList/>
                </section>
            </div>
        </main>
    );
}