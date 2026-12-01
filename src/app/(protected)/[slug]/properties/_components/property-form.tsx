"use client";

import { useId, type FormEvent } from "react";
import { ArrowRight, Hash, Phone } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { digitsOnly } from "@/src/lib/helpers/numeric-input";
import type { PropertiesFormData } from "@/src/types/properties/request.type";

interface PropertyFormProps {
	defaultValues?: Partial<PropertiesFormData>;
	onSubmit?: (values: PropertiesFormData) => void;
	submitLabel?: string;
}

export default function PropertyForm({
	defaultValues,
	onSubmit,
	submitLabel = "Save property",
}: PropertyFormProps) {
	const formId = useId();

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!onSubmit) return;

		const formData = new FormData(event.currentTarget);
		onSubmit({
			name: String(formData.get("name") ?? "").trim(),
			address: String(formData.get("address") ?? "").trim(),
			contact_no: String(formData.get("contact_no") ?? ""),
			slots: Number(formData.get("slots") ?? 0),
		});
	};

	return (
		<form className="space-y-5" id="property-form" onSubmit={handleSubmit}>
			<div className="grid gap-5 sm:grid-cols-2">
				<div className="space-y-2 sm:col-span-2">
					<label className="text-sm font-medium text-[#2c4439]" htmlFor={`${formId}-name`}>
						Property name <span className="text-[#a4473d]">*</span>
					</label>
					<input
						autoComplete="organization"
						className="h-12 w-full rounded-xl border border-[#dfe5dc] bg-white px-4 text-sm text-[#18372e] outline-none transition placeholder:text-[#a7b0a8] hover:border-[#bdcdbd] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
						defaultValue={defaultValues?.name ?? ""}
						id={`${formId}-name`}
						name="name"
						placeholder="e.g. Willow Creek Cottage"
						required
					/>
				</div>

				<div className="space-y-2 sm:col-span-2">
					<label className="text-sm font-medium text-[#2c4439]" htmlFor={`${formId}-address`}>
						Property address <span className="text-[#a4473d]">*</span>
					</label>
					<textarea
						autoComplete="street-address"
						className="min-h-28 w-full resize-y rounded-xl border border-[#dfe5dc] bg-white px-4 py-3 text-sm leading-6 text-[#18372e] outline-none transition placeholder:text-[#a7b0a8] hover:border-[#bdcdbd] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
						defaultValue={defaultValues?.address ?? ""}
						id={`${formId}-address`}
						name="address"
						placeholder="Street, city, state, and postal code"
						required
						rows={3}
					/>
					<p className="text-xs leading-5 text-[#89948a]">
						Include the full address so it’s easy to identify this property.
					</p>
				</div>

				<div className="space-y-2">
					<label className="text-sm font-medium text-[#2c4439]" htmlFor={`${formId}-contact`}>
						Contact number <span className="text-[#a4473d]">*</span>
					</label>
					<div className="relative">
						<Phone aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948a]" />
						<input
							autoComplete="tel"
							className="h-12 w-full rounded-xl border border-[#dfe5dc] bg-white pl-10 pr-4 text-sm text-[#18372e] outline-none transition placeholder:text-[#a7b0a8] hover:border-[#bdcdbd] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
							defaultValue={defaultValues?.contact_no ?? ""}
							id={`${formId}-contact`}
							inputMode="numeric"
							name="contact_no"
							onChange={(event) => {
								event.currentTarget.value = digitsOnly(event.currentTarget.value);
							}}
							placeholder="e.g. 5035550142"
							required
							type="tel"
						/>
					</div>
					<p className="text-xs text-[#89948a]">Digits only, including area or country code.</p>
				</div>

				<div className="space-y-2">
					<label className="text-sm font-medium text-[#2c4439]" htmlFor={`${formId}-slots`}>
						Units / slots <span className="text-[#a4473d]">*</span>
					</label>
					<div className="relative">
						<Hash aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948a]" />
						<input
							className="h-12 w-full rounded-xl border border-[#dfe5dc] bg-white pl-10 pr-4 text-sm text-[#18372e] outline-none transition placeholder:text-[#a7b0a8] hover:border-[#bdcdbd] focus:border-[#739477] focus:ring-4 focus:ring-[#739477]/15"
							defaultValue={defaultValues?.slots ?? ""}
							id={`${formId}-slots`}
							inputMode="numeric"
							name="slots"
							onChange={(event) => {
								event.currentTarget.value = digitsOnly(event.currentTarget.value);
							}}
							placeholder="e.g. 4"
							required
							type="text"
						/>
					</div>
					<p className="text-xs text-[#89948a]">Enter the number of rentable units.</p>
				</div>
			</div>

			<div className="border-t border-[#eef0ea] pt-5">
				<Button
					className="h-12 w-full rounded-xl bg-[#315d43] text-white hover:bg-[#244a38]"
					type="submit"
				>
					{submitLabel}
					<ArrowRight aria-hidden="true" className="ml-1 size-4" />
				</Button>
			</div>
		</form>
	);
}