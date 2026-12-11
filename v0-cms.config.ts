import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Portfolio profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        alias: z.string(),
        role: z.string(),
        introduction: fields.textarea(),
        about: fields.textarea(),
        location: z.string(),
        education: z.string(),
        email: fields.email(),
      }),
    }),
    interests: defineCollection({
      label: 'Interests',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        description: fields.textarea(),
        order: z.number(),
      }),
    }),
  },
})
