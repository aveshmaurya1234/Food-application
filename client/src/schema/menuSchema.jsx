import { z } from 'zod'

export const menuSchema = z.object({
    title: z.string().trim().min(1, 'Menu name is required.'),
    description: z.string().trim().min(1, 'Menu description is required.'),

    price: z.string().trim().min(1, 'Menu price is required.')
        .refine(
            (value) => Number.isFinite(Number(value)) && Number(value) >= 0,
            'Please enter a valid menu price.'
        ),
    
    category: z.string().trim().min(1, "Please select a menu category."),
    image: z.instanceof(File).optional().nullable()
})