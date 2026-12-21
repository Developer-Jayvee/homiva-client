import { string, z } from "zod";


export const unitSchema = z.object({
    name: z.string(),
    width: z.string(),
    height: z.string(),
    rooms: z.string(),
    price: z.string(),
    is_listed: z.boolean()
});

export type UnitFormData = z.infer<typeof unitSchema>;
export type UnitFormData_Optional = Partial<UnitFormData>;