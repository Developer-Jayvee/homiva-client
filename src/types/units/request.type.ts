import { string, z } from "zod";


export const unitSchema = z.object({
   name: z.string().trim().min(1, "Enter a unit name."),
    width: z.number({ error: "Enter a valid width." }).positive("Width must be greater than zero."),
    height: z.number({ error: "Enter a valid height." }).positive("Height must be greater than zero."),
    rooms: z.number({ error: "Enter a valid room count." }).int("Rooms must be a whole number.").min(0, "Rooms cannot be negative."),
    price: z.number({ error: "Enter a valid price." }).min(0, "Price cannot be negative."),
    is_listed: z.boolean(),
});

export type UnitFormData = z.infer<typeof unitSchema>;
export type UnitFormData_Optional = Partial<UnitFormData>;