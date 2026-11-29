"use client"

import * as React from "react"
import {
  Send,
  Loader2,
  Palette,
  MessageSquareText,
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  X,
} from "lucide-react"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"
import {
  contactValidation,
  QUERY_TYPE_LABELS,
  MAX_CONTACT_IMAGES,
  MAX_IMAGE_SIZE_BYTES,
  ACCEPTED_IMAGE_TYPES,
  type QueryType,
} from "@/validation/contactValidation"

interface SelectedImage {
  file: File
  previewUrl: string
}

const QUERY_OPTIONS: {
  value: QueryType
  label: string
  hint: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  {
    value: "product_query",
    label: "Product Query",
    hint: "Pricing, sizing & custom art",
    icon: Palette,
  },
  {
    value: "general_query",
    label: "General Query",
    hint: "Workshops, shipping & studio",
    icon: MessageSquareText,
  },
  {
    value: "complaint",
    label: "Complaint",
    hint: "Order issue or delivery concern",
    icon: AlertCircle,
  },
]

export default function ContactForm() {
  const generateUploadUrl = useMutation(api.inquiries.generateUploadUrl)
  const createInquiry = useMutation(api.inquiries.createInquiry)

  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const [name, setName] = React.useState("")
  const [phoneNumber, setPhoneNumber] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [queryType, setQueryType] = React.useState<QueryType>("product_query")
  const [description, setDescription] = React.useState("")
  const [images, setImages] = React.useState<SelectedImage[]>([])
  const [isDragging, setIsDragging] = React.useState(false)

  const [errors, setErrors] = React.useState<
    Partial<Record<keyof typeof contactValidation.shape, string>>
  >({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  // Revoke object URLs on unmount to avoid memory leaks
  React.useEffect(() => {
    return () => {
      images.forEach((item) => URL.revokeObjectURL(item.previewUrl))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleFilesAdded = (incomingFiles: FileList | File[]) => {
    const fileArray = Array.from(incomingFiles)
    if (fileArray.length === 0) return

    const remainingSlots = MAX_CONTACT_IMAGES - images.length
    if (remainingSlots <= 0) {
      toast.add({
        title: "Maximum limit reached",
        description: `You can upload up to ${MAX_CONTACT_IMAGES} images.`,
        type: "error",
      })
      return
    }

    if (fileArray.length > remainingSlots) {
      toast.add({
        title: `Only ${MAX_CONTACT_IMAGES} images allowed`,
        description: `Added the first ${remainingSlots} image${remainingSlots > 1 ? "s" : ""}.`,
        type: "error",
      })
    }

    const candidates = fileArray.slice(0, remainingSlots)
    const validAdditions: SelectedImage[] = []

    for (const file of candidates) {
      if (
        !ACCEPTED_IMAGE_TYPES.includes(
          file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]
        )
      ) {
        toast.add({
          title: "Unsupported format",
          description: `"${file.name}" was skipped. Use JPG, PNG, or WebP.`,
          type: "error",
        })
        continue
      }

      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        toast.add({
          title: "Image too large",
          description: `"${file.name}" exceeds 5 MB.`,
          type: "error",
        })
        continue
      }

      validAdditions.push({
        file,
        previewUrl: URL.createObjectURL(file),
      })
    }

    if (validAdditions.length > 0) {
      setImages((prev) => [...prev, ...validAdditions])
      if (submitted) setSubmitted(false)
      if (errors.images) {
        setErrors((prev) => ({ ...prev, images: undefined }))
      }
    }
  }

  const handleRemoveImage = (indexToRemove: number) => {
    setImages((prev) => {
      const target = prev[indexToRemove]
      if (target) {
        URL.revokeObjectURL(target.previewUrl)
      }
      return prev.filter((_, idx) => idx !== indexToRemove)
    })
    if (errors.images) {
      setErrors((prev) => ({ ...prev, images: undefined }))
    }
  }

  const handleSubmit: React.ComponentProps<"form">["onSubmit"] = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    setErrors({})

    const parsed = contactValidation.safeParse({
      name,
      phoneNumber,
      address,
      queryType,
      description,
      images: images.map((item) => item.file),
    })

    if (!parsed.success) {
      const fieldErrors: Partial<
        Record<keyof typeof contactValidation.shape, string>
      > = {}
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof typeof contactValidation.shape
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message
        }
      }
      setErrors(fieldErrors)
      toast.add({
        title: "Please check your details",
        description: parsed.error.issues[0]?.message ?? "Invalid form input",
        type: "error",
      })
      return
    }

    setIsSubmitting(true)
    try {
      // 1. Upload attached images (if any) to Convex File Storage
      const uploadedStorageIds: Id<"_storage">[] = []

      for (const item of images) {
        const postUrl = await generateUploadUrl()
        const uploadResult = await fetch(postUrl, {
          method: "POST",
          headers: { "Content-Type": item.file.type },
          body: item.file,
        })

        if (!uploadResult.ok) {
          throw new Error(`Failed to upload ${item.file.name}`)
        }

        const { storageId } = (await uploadResult.json()) as {
          storageId: Id<"_storage">
        }
        uploadedStorageIds.push(storageId)
      }

      // 2. Save inquiry record with optional storage IDs
      await createInquiry({
        name: parsed.data.name,
        phoneNumber: parsed.data.phoneNumber,
        address: parsed.data.address,
        queryType: parsed.data.queryType,
        description: parsed.data.description,
        imageStorageIds:
          uploadedStorageIds.length > 0 ? uploadedStorageIds : undefined,
      })

      toast.add({
        title: "Message Sent",
        description: `Your ${QUERY_TYPE_LABELS[parsed.data.queryType].toLowerCase()} has been received. We will reach out shortly.`,
        type: "success",
      })

      // 3. Clean up previews & reset form
      images.forEach((item) => URL.revokeObjectURL(item.previewUrl))
      setImages([])
      setSubmitted(true)
      setName("")
      setPhoneNumber("")
      setAddress("")
      setQueryType("product_query")
      setDescription("")
    } catch {
      toast.add({
        title: "Submission Failed",
        description: "Unable to send your message right now. Please try again.",
        type: "error",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="rounded-2xl border border-primary/25 bg-card/80 p-5 shadow-2xl shadow-primary/5 sm:p-8">
      <div className="border-b border-primary/20 pb-5">
        <span className="font-serif text-[11px] tracking-[0.25em] text-primary uppercase">
          Send Us a Message
        </span>
        <h2 className="mt-1 font-serif text-xl font-bold tracking-wide text-foreground sm:text-2xl">
          How Can We Assist You?
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-neutral-400 sm:text-sm">
          Fill out the details below and our studio will respond within 24
          working hours.
        </p>
      </div>

      {submitted && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 text-xs text-emerald-300 sm:text-sm">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-400" />
          <div className="space-y-1">
            <p className="font-serif font-semibold tracking-wide text-emerald-200">
              Thank you for contacting Siri Handicrafts!
            </p>
            <p className="text-emerald-300/90">
              We have recorded your inquiry and will get back to you on your
              phone number soon.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Query Type Enum Selector */}
        <fieldset className="space-y-2.5">
          <legend className="font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase">
            Query Type <span className="text-primary">*</span>
          </legend>

          <div
            role="radiogroup"
            aria-label="Select query type"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
          >
            {QUERY_OPTIONS.map((option) => {
              const Icon = option.icon
              const isSelected = queryType === option.value
              return (
                <label
                  key={option.value}
                  className={cn(
                    "group relative flex cursor-pointer flex-col gap-1.5 rounded-xl border p-3.5 transition-all duration-200",
                    isSelected
                      ? "border-primary bg-primary/15 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                      : "border-primary/20 bg-neutral-950/90 hover:border-primary/50"
                  )}
                >
                  <input
                    type="radio"
                    name="queryType"
                    value={option.value}
                    checked={isSelected}
                    onChange={() => {
                      setQueryType(option.value)
                      if (errors.queryType) {
                        setErrors((prev) => ({ ...prev, queryType: undefined }))
                      }
                    }}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <Icon
                      className={cn(
                        "size-4 transition-colors",
                        isSelected
                          ? "text-primary"
                          : "text-neutral-400 group-hover:text-primary"
                      )}
                    />
                    <span
                      className={cn(
                        "size-2 rounded-full transition-all",
                        isSelected ? "scale-110 bg-primary" : "bg-neutral-700"
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "font-serif text-xs font-semibold tracking-wider uppercase",
                      isSelected ? "text-primary" : "text-foreground"
                    )}
                  >
                    {option.label}
                  </span>
                  <span className="text-[11px] leading-snug text-neutral-400">
                    {option.hint}
                  </span>
                </label>
              )
            })}
          </div>
          {errors.queryType && (
            <p role="alert" className="text-xs text-red-400">
              {errors.queryType}
            </p>
          )}
        </fieldset>

        {/* Customer Name & Phone Number Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Customer Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase"
            >
              Full Name <span className="text-primary">*</span>
            </label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (submitted) setSubmitted(false)
                if (errors.name)
                  setErrors((prev) => ({ ...prev, name: undefined }))
              }}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.name)}
              className="h-11 border-primary/30 bg-neutral-950 px-3.5 text-white placeholder:text-neutral-500 focus-visible:border-primary focus-visible:ring-primary/30"
            />
            {errors.name && (
              <p role="alert" className="text-xs text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-phone"
              className="block font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase"
            >
              Phone Number <span className="text-primary">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3.5 border-r border-primary/25 pr-2.5 font-serif text-xs font-medium text-primary">
                +91
              </span>
              <Input
                id="contact-phone"
                name="phoneNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value)
                  if (submitted) setSubmitted(false)
                  if (errors.phoneNumber) {
                    setErrors((prev) => ({ ...prev, phoneNumber: undefined }))
                  }
                }}
                placeholder="98765 43210"
                aria-invalid={Boolean(errors.phoneNumber)}
                className="h-11 border-primary/30 bg-neutral-950 pr-3.5 pl-14 text-white placeholder:text-neutral-500 focus-visible:border-primary focus-visible:ring-primary/30"
              />
            </div>
            {errors.phoneNumber && (
              <p role="alert" className="text-xs text-red-400">
                {errors.phoneNumber}
              </p>
            )}
          </div>
        </div>

        {/* Customer Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-address"
            className="block font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase"
          >
            Address <span className="text-primary">*</span>
          </label>
          <Textarea
            id="contact-address"
            name="address"
            rows={2}
            autoComplete="street-address"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              if (submitted) setSubmitted(false)
              if (errors.address) {
                setErrors((prev) => ({ ...prev, address: undefined }))
              }
            }}
            placeholder="House/Flat No., Street, City, State & PIN Code"
            aria-invalid={Boolean(errors.address)}
            className="resize-none border-primary/30 bg-neutral-950 px-3.5 py-2.5 text-white placeholder:text-neutral-500 focus-visible:border-primary focus-visible:ring-primary/30"
          />
          {errors.address && (
            <p role="alert" className="text-xs text-red-400">
              {errors.address}
            </p>
          )}
        </div>

        {/* Query Description */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-description"
              className="block font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase"
            >
              Description <span className="text-primary">*</span>
            </label>
            <span className="font-mono text-[11px] text-neutral-500">
              {description.length}/1000
            </span>
          </div>
          <Textarea
            id="contact-description"
            name="description"
            rows={4}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value)
              if (submitted) setSubmitted(false)
              if (errors.description) {
                setErrors((prev) => ({ ...prev, description: undefined }))
              }
            }}
            placeholder={
              queryType === "product_query"
                ? "Share the artwork name (e.g., Dasavatara panel), preferred dimensions, or customization ideas..."
                : queryType === "complaint"
                  ? "Please include your order reference and describe the issue so we can resolve it promptly..."
                  : "Tell us how we can help you..."
            }
            aria-invalid={Boolean(errors.description)}
            className="border-primary/30 bg-neutral-950 px-3.5 py-2.5 text-white placeholder:text-neutral-500 focus-visible:border-primary focus-visible:ring-primary/30"
          />
          {errors.description && (
            <p role="alert" className="text-xs text-red-400">
              {errors.description}
            </p>
          )}
        </div>

        {/* Optional Image Upload (Maximum 2 Images) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-images"
              className="block font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase"
            >
              Reference Images{" "}
              <span className="font-sans text-[11px] font-normal tracking-normal text-neutral-400 normal-case">
                (Optional)
              </span>
            </label>
            <span className="font-mono text-[11px] text-primary">
              {images.length}/{MAX_CONTACT_IMAGES} uploaded
            </span>
          </div>

          <input
            ref={fileInputRef}
            id="contact-images"
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            multiple
            disabled={images.length >= MAX_CONTACT_IMAGES || isSubmitting}
            onChange={(e) => {
              if (e.target.files) {
                handleFilesAdded(e.target.files)
              }
              // Reset value so re-selecting the same file after removal triggers onChange
              e.target.value = ""
            }}
            className="sr-only"
          />

          {/* Dropzone (shown until 2 images are selected) */}
          {images.length < MAX_CONTACT_IMAGES && (
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  fileInputRef.current?.click()
                }
              }}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                if (e.dataTransfer.files) {
                  handleFilesAdded(e.dataTransfer.files)
                }
              }}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-5 text-center transition-all",
                isDragging
                  ? "border-primary bg-primary/10"
                  : "border-primary/30 bg-neutral-950/80 hover:border-primary/60 hover:bg-neutral-900/70"
              )}
            >
              <div className="flex size-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                <ImagePlus className="size-5" />
              </div>
              <div className="space-y-0.5">
                <p className="font-serif text-xs font-medium tracking-wider text-foreground">
                  Click to upload or drag &amp; drop
                </p>
                <p className="text-[11px] text-neutral-400">
                  JPG, PNG, or WebP • Max 5 MB each (up to{" "}
                  {MAX_CONTACT_IMAGES - images.length} more)
                </p>
              </div>
            </div>
          )}

          {/* Selected Image Previews */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              {images.map((item, index) => (
                <div
                  key={item.previewUrl}
                  className="group relative overflow-hidden rounded-xl border border-primary/30 bg-neutral-950 p-2"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.previewUrl}
                      alt={`Attachment preview ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      aria-label={`Remove ${item.file.name}`}
                      className="absolute top-2 right-2 flex size-7 cursor-pointer items-center justify-center rounded-full border border-primary/40 bg-black/85 text-white transition-colors hover:border-red-500 hover:bg-red-600"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5 text-[11px] text-neutral-400">
                    <span className="truncate font-medium text-neutral-300">
                      {item.file.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10px]">
                      {(item.file.size / (1024 * 1024)).toFixed(1)} MB
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {errors.images && (
            <p role="alert" className="text-xs text-red-400">
              {errors.images}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full cursor-pointer gap-2 bg-primary px-8 font-serif text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-all hover:bg-primary/90 disabled:opacity-50 sm:w-auto"
        >
          <span>{isSubmitting ? "Sending..." : "Submit Inquiry"}</span>
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
        </Button>
      </form>
    </div>
  )
}
