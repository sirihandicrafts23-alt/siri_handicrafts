export default function Loading() {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center bg-background px-4">
      <div className="size-10 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
      <p className="mt-4 font-serif text-xs tracking-[0.25em] text-primary uppercase">
        Loading...
      </p>
    </div>
  )
}
