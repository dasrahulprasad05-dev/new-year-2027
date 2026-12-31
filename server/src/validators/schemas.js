import { z } from 'zod';

export const PLANET_IDS = ['earth', 'mars', 'jupiter', 'saturn', 'neptune', 'venus'];

export const createWishSchema = z.object({
  author: z
    .string()
    .trim()
    .min(1, 'Name or alias is required')
    .max(40, 'Name must be 40 characters or fewer')
    .default('Stargazer'),
  message: z
    .string()
    .trim()
    .min(2, 'Write at least 2 characters for your wish')
    .max(260, 'Wish must be 260 characters or fewer'),
  planet: z.enum(PLANET_IDS).default('jupiter'),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid star color')
    .default('#F5C76B'),
  isPublic: z.boolean().default(true),
});

export const createCapsuleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Give your capsule a title')
    .max(80, 'Title must be 80 characters or fewer'),
  senderName: z
    .string()
    .trim()
    .min(1, 'Your name is required')
    .max(40, 'Name must be 40 characters or fewer'),
  message: z
    .string()
    .trim()
    .min(10, 'Write at least 10 characters to your future self')
    .max(2500, 'Message must be 2500 characters or fewer'),
  mood: z
    .enum(['hopeful', 'grateful', 'ambitious', 'peaceful', 'fearless', 'reflective'])
    .default('hopeful'),
  unlockDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format')
    .default('2027-12-31'),
  hint: z.string().trim().max(120).optional().default(''),
});

export const unlockCapsuleSchema = z.object({
  accessKey: z.string().trim().min(6, 'Enter a valid capsule access key').max(40),
  preview: z.boolean().optional().default(false),
});

export const createGreetingSchema = z.object({
  sender: z.string().trim().min(1).max(40),
  recipient: z.string().trim().min(1).max(40),
  theme: z
    .enum(['utsav', 'kalyani', 'temple', 'indiagate', 'tiranga', 'year2027', 'supernova', 'aurora', 'rose', 'prism'])
    .default('utsav'),
  message: z.string().trim().min(5).max(320),
});

export const createGoalSchema = z.object({
  planetId: z.enum(PLANET_IDS),
  goal: z.string().trim().min(3).max(200),
  visitorId: z.string().trim().min(4).max(80),
});
