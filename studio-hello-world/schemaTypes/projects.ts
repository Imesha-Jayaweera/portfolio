import { defineField, defineType } from 'sanity'

export const projects = defineType({
    name: 'project',
    title: 'Projects',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (rule) => rule.required()
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string'
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text'
        }),
        defineField({
            name: 'details',
            title: 'Project Details',
            type: 'text'
        }),
        defineField({
            name: 'techStack',
            title: 'Tech Stack',
            type: 'array',
            of: [{ type: 'string' }]
        }),
        defineField({
            name: 'features',
            title: 'Features',
            type: 'array',
            of: [{ type: 'string' }]
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: ['completed', 'ongoing', 'planned']
            }
        }),
        defineField({
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: ['frontend', 'fullstack', 'mobile']
            }
        }),
        defineField({
            name: 'githubUrl',
            title: 'GitHub URL',
            type: 'url'
        }),
        defineField({
            name: 'image',
            title: 'Project Image',
            type: 'image',
            options: {
                hotspot: true
            }
        }),
        {
            name: 'slug',
            title: 'slug',
            type: 'slug',
            options: {
                source: 'title', maxLength: 96
            }
        }
    ]
})
