import { z } from "zod";

export const tenantSchema = z.object({
	first_name: z.string().trim().min(1, "Enter a first name."),
	last_name: z.string().trim().min(1, "Enter a last name."),
	email: z
		.string()
		.trim()
		.min(1, "Enter an email address.")
		.email("Enter a valid email address."),
	contact_no: z.string().trim().min(1, "Enter a contact number."),
	unit_id: z.string().min(1, "Select a unit for this tenant."),
});
          
export type TenantFormValues = z.infer<typeof tenantSchema>;
