import { defineField, defineType } from 'sanity';

export const newsType = defineType({
  name: 'news',
  title: 'সংবাদ (News)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'শিরোনাম',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'লিংক স্লাগ (ইংরেজিতে লিখুন, যেমন: dhaka-metro-update)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'বিভাগ',
      type: 'string',
      options: {
        list: [
          { title: 'জাতীয়', value: 'national' },
          { title: 'রাজনীতি', value: 'politics' },
          { title: 'সারাদেশ', value: 'country' },
          { title: 'অর্থনীতি', value: 'economy' },
          { title: 'খেলা', value: 'sports' },
          { title: 'বিনোদন', value: 'entertainment' },
          { title: 'প্রযুক্তি', value: 'tech' },
          { title: 'ছবিঘর', value: 'photos' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'মূল ছবি',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imageCaption',
      title: 'ছবির ক্যাপশন ও ক্রেডিট',
      type: 'string',
    }),
    defineField({
      name: 'summary',
      title: 'সংক্ষিপ্ত বিবরণ (লিড)',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'বিস্তারিত খবর',
      type: 'text',
      rows: 10,
      description: 'প্রতিটি প্যারাগ্রাফের পর একটি করে খালি লাইন দিন',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'প্রতিবেদক',
      type: 'string',
      initialValue: 'নিজস্ব প্রতিবেদক',
    }),
    defineField({
      name: 'location',
      title: 'এলাকা',
      type: 'string',
      initialValue: 'ঢাকা',
    }),
    defineField({
      name: 'isLead',
      title: 'মেইন লিড নিউজ?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isBreaking',
      title: 'ব্রেকিং নিউজ টিকারে দেখাবে?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'publishedAt',
      title: 'প্রকাশের সময়',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
});
