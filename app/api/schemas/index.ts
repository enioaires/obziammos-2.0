import { t } from "elysia";

export const ErrorResponseSchema = t.Object({
  success: t.Literal(false),
  error: t.Object({
    code: t.String(),
    message: t.String(),
    details: t.Optional(t.Any())
  })
})

export const SuccessResponseSchema = t.Object({
  success: t.Literal(true),
  data: t.Any()
})