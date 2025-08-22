import { errorCodes } from "@/lib/constants";
import prisma from "@/lib/prisma";
import { Elysia, t } from "elysia";

export interface MenuTag {
  id: string;
  name: string;
  href: string;
  imageUrl?: string;
  order: number;
}

const MenuTagCreateSchema = t.Object({
  name: t.String(),
  imageUrl: t.Optional(t.String()),
});

export const tagsRoutes = new Elysia({ prefix: "/tags" })
  .post('/', async ({ body, set }) => {
    try {
      const { name, imageUrl } = body;

      const normalizedName = name.toLowerCase().replaceAll(' ', '-');

      const href = `/tags/${normalizedName}`;

      const tag = await prisma.menuTag.create({
        data: {
          name,
          href,
          imageUrl,
          order: 0,
        },
      })

      set.status = 201;
      return {
        success: true,
        data: tag,
      }
    } catch (error: any) {
      set.status = 500
      return {
        success: false,
        error: {
          code: errorCodes.INTERNAL_ERROR,
          message: 'Failed to add email to waitlist',
          details: process.env.NODE_ENV === 'development' ? error : undefined
        }
      }
    }
  },
    {
      body: MenuTagCreateSchema,
      detail: {
        summary: 'Create a new tag',
        tags: ['tags'],
        description: 'Create a new tag',
        security: [{ cookieAuth: [] }],
      }
    }
  )