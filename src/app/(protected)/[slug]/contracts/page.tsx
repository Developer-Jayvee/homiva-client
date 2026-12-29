import { FileText } from "lucide-react";
import { EmptyState } from "@/src/components/ui/empty-state";

export default function ContractsPage() {
  return (
    <main className="mx-auto max-w-360 px-5 py-8 sm:px-8 lg:px-10">
      <header className="mb-7">
        <p className="mb-2 text-sm text-[#849087]">Management</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#234535] sm:text-[2rem]">
          Contracts
        </h1>
        <p className="mt-2 text-sm text-[#7c887e]">
          Create and manage contracts for your properties.
        </p>
      </header>

      <EmptyState
        icon={<FileText />}
        title="No contracts yet"
        description="Contracts for your properties and tenants will appear here."
      />
    </main>
  );
}
