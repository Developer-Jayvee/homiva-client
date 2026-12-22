import { z } from "zod";

export const tenantSchema = z.object({
	firstName: z.string().trim().min(1, "Enter a first name."),
	lastName: z.string().trim().min(1, "Enter a last name."),
	email: z
		.string()
		.trim()
		.min(1, "Enter an email address.")
		.email("Enter a valid email address."),
	contactNumber: z.string().trim().min(1, "Enter a contact number."),
	unitId: z.string().min(1, "Select a unit for this tenant."),
});

export type TenantFormValues = z.infer<typeof tenantSchema>;
