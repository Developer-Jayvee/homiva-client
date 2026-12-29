import { ReceiptText } from "lucide-react";
import { EmptyState } from "@/src/components/ui/empty-state";

export default function BillsPage() {
  return (
    <main className="mx-auto max-w-360 px-5 py-8 sm:px-8 lg:px-10">
      <header className="mb-7">
        <p className="mb-2 text-sm text-[#849087]">Management</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#234535] sm:text-[2rem]">
          Bills
        </h1>
        <p className="mt-2 text-sm text-[#7c887e]">
          Track and manage bills across your properties.
        </p>
      </header>

      <EmptyState
        icon={<ReceiptText />}
        title="No bills yet"
        description="Bills for your properties will appear here."
      />
    </main>
  );
}
