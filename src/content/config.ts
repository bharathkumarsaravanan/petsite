import { defineCollection, z } from 'astro:content';

const pets = defineCollection({
	type: 'content',
	schema: z.object({
		name: z.string(),
		species: z.enum(['Dog', 'Cat', 'Rabbit', 'Bird', 'Other']),
		breed: z.string(),
		age: z.string(),
		size: z.enum(['Small', 'Medium', 'Large']),
		gender: z.enum(['Male', 'Female']),
		location: z.string(),
		intakeDate: z.date(),
		adoptionStatus: z.enum(['available', 'pending', 'fostered']),
		temperament: z.array(z.string()).min(1),
		tags: z.array(z.string()).default([]),
		heroImage: z.string().url().or(z.string().startsWith('/')),
		gallery: z.array(z.string()).optional(),
		description: z.string(),
		featured: z.boolean().default(false),
		fee: z.number().optional()
	})
});

const blog = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		publishDate: z.date(),
		author: z.string(),
		coverImage: z.string().optional(),
		tags: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false)
	})
});

export const collections = { pets, blog };

