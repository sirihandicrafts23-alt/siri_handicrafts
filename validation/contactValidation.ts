import { z } from "zod"

export const QUERY_TYPES = [
  "product_query",
  "general_query",
  "complaint",
] as const

export type QueryType = (typeof QUERY_TYPES)[number]

export const QUERY_TYPE_LABELS: Record<QueryType, string> = {
  product_query: "Product Query",
  general_query: "General Query",
  complaint: "Complaint",
}

export const MAX_CONTACT_IMAGES = 2
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const

const imageFileSchema = z
  .custom<File>((val) => typeof File !== "undefined" && val instanceof File, {
    message: "Invalid file selected",
  })
  .refine(
    (file) =>
      ACCEPTED_IMAGE_TYPES.includes(
        file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]
      ),
    "Only JPG, PNG, or WebP images are allowed"
  )
  .refine(
    (file) => file.size <= MAX_IMAGE_SIZE_BYTES,
    "Each image must be smaller than 5 MB"
  )

export const contactValidation = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name must be under 80 characters"),
  phoneNumber: z
    .string()
    .trim()
    .regex(
      /^(\+91[\-\s]?)?[6-9]\d{9}$/,
      "Please enter a valid 10-digit Indian mobile number"
    ),
  address: z
    .string()
    .trim()
    .min(8, "Please enter your complete address with city and PIN code")
    .max(300, "Address is too long"),
  queryType: z.enum(QUERY_TYPES, {
    message: "Please select a query type",
  }),
  description: z
    .string()
    .trim()
    .min(10, "Please describe your query in at least 10 characters")
    .max(1000, "Description must be under 1000 characters"),
  images: z
    .array(imageFileSchema)
    .max(
      MAX_CONTACT_IMAGES,
      `You can upload a maximum of ${MAX_CONTACT_IMAGES} images`
    )
    .optional(),
})

export type ContactFormValues = z.infer<typeof contactValidation>
