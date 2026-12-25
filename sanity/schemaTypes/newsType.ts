import { defineField, defineType } from 'sanity';
import { categories } from '@/data/news';

const categoryOptions = categories
  .filter((cat) => cat.slug !== 'latest')
  .map((cat) => ({
    title: cat.name,
    value: cat.slug,
  }));

export const newsType = defineType({
  name: 'news',
  title: 'সংবাদ (News)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'শিরোনাম',
      type: 'string',
      validation: (rule) => rule.required().error('সংবাদের শিরোনাম দেওয়া আবশ্যক'),
    }),
    defineField({
      name: 'slug',
      title: 'স্লাগ (URL লিংক)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required().error('Generate বাটনে ক্লিক করে স্লাগ তৈরি করুন'),
    }),
    defineField({
      name: 'category',
      title: 'বিভাগ',
      type: 'string',
      options: {
        list: categoryOptions,
      },
      initialValue: 'national',
      validation: (rule) => rule.required().error('একটি বিভাগ নির্বাচন করুন'),
    }),
    defineField({
      name: 'mainImage',
      title: 'মূল ছবি',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'imageCaption',
      title: 'মূল ছবির ক্যাপশন ও ক্রেডিট',
      type: 'string',
      placeholder: 'যেমন: রাজধানীর একটি দৃশ্য | ছবি: নিজস্ব প্রতিবেদক',
    }),
    defineField({
      name: 'summary',
      title: 'সংক্ষিপ্ত সারসংক্ষেপ',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'richBody',
      title: 'বিস্তারিত সংবাদ (রিচ টেক্সট এডিটর)',
      description: 'বোল্ড, উপ-শিরোনাম, উদ্ধৃতি ও লেখার মাঝখানে ছবি যুক্ত করতে এটি ব্যবহার করুন।',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'সাধারণ অনুচ্ছেদ', value: 'normal' },
            { title: 'উপ-শিরোনাম (বড়)', value: 'h2' },
            { title: 'উপ-শিরোনাম (ছোট)', value: 'h3' },
            { title: 'উদ্ধৃতি (Quote)', value: 'blockquote' },
          ],
          lists: [
            { title: 'বুলেট তালিকা', value: 'bullet' },
            { title: 'নম্বর তালিকা', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'বোল্ড', value: 'strong' },
              { title: 'ইটালিক', value: 'em' },
              { title: 'আন্ডারলাইন', value: 'underline' },
            ],
          },
        },
        {
          type: 'image',
          title: 'ভেতরের ছবি',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              title: 'ছবির ক্যাপশন',
              type: 'string',
            },
            {
              name: 'credit',
              title: 'ফটো ক্রেডিট',
              type: 'string',
              placeholder: 'যেমন: ছবি: নিজস্ব প্রতিবেদক',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'body',
      title: 'সাধারণ বিস্তারিত লেখা (পুরোনো খবরের জন্য)',
      description: 'ওপরের রিচ টেক্সট এডিটরে লিখলে এখানে লেখার প্রয়োজন নেই।',
      type: 'text',
      rows: 6,
    }),
    defineField({
      name: 'gallery',
      title: 'ছবিঘর / ফটো স্টোরি গ্যালারি (একাধিক ছবি)',
      description: 'একটি খবরে বা ফটো স্টোরিতে একাধিক ছবি যোগ করতে এখানে আপলোড করুন।',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              title: 'ছবির ক্যাপশন',
              type: 'string',
            },
            {
              name: 'credit',
              title: 'ফটো ক্রেডিট',
              type: 'string',
              placeholder: 'যেমন: ছবি: নিজস্ব প্রতিবেদক',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'author',
      title: 'প্রতিবেদক',
      type: 'string',
      initialValue: 'নিজস্ব প্রতিবেদক',
    }),
    defineField({
      name: 'location',
      title: 'স্থান',
      type: 'string',
      initialValue: 'ঢাকা',
    }),
    defineField({
      name: 'publishedAt',
      title: 'প্রকাশের সময়',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'isLead',
      title: 'লিড নিউজ হিসেবে দেখান',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isBreaking',
      title: 'ব্রেকিং নিউজ টিকারে দেখান',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'author',
      media: 'mainImage',
    },
  },
});

export const newsTypes = newsType;
export const news = newsType;
export default newsType;
