import { UnitDetailsContent } from "./_components/unit-details-content";

export default async function UnitDetails({
	params,
}: {
	params: Promise<{ slug: string; unitId: string }>;
}) {
	const { slug, unitId } = await params;

	return (
		<main className="mx-auto max-w-360 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
			<UnitDetailsContent slug={slug} unitId={unitId} />
		</main>
	);
}
