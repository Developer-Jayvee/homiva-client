import { z } from "zod";


export const propertiesSchema = z.object({
    name : z.string(),
    address: z.string(),
    contact_no: z.string(),
    slots: z.number().min(0)
})

export type PropertiesFormData = z.infer<typeof propertiesSchema>;
export type PropertiesFormData_Optional = Partial<z.infer<typeof propertiesSchema>>