import { z } from "zod";
import { CUISINES } from "@/constant/foodOptions";

export const restaurantSchema = z.object({
    restaurantName: z.string().trim().min(2, "Restaurant name is required."),
    city: z.string().trim().min(2, "City is required."),
    country: z.string().trim().min(2, "Country is required."),
    address: z.string().trim().min(5, "Complete address is required."),
    deliveryTime: z.coerce.number()
        .int()
        .min(1, "Delivery time must be at least 1 minute.")
        .max(300, "Delivery time cannot exceed 300 minutes."),
    cuisines: z.array(z.enum(CUISINES))
        .min(1, "Select at least one cuisine."),
    image: z.any().optional(),
});

//  image: z.instanceof(File).optional(),