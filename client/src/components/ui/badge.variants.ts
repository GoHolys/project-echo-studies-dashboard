import { cva, type VariantProps } from "class-variance-authority"

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    {
        variants: {
            variant: {
                default: "border-transparent bg-primary text-primary-foreground shadow-md shadow-primary/30",
                secondary: "border-transparent bg-secondary text-secondary-foreground",
                destructive: "border-transparent bg-destructive text-destructive-foreground",
                outline: "text-foreground border-accent/30",
                success: "border-transparent bg-emerald-600 text-white shadow-md shadow-emerald-600/30",
                warning: "border-transparent bg-amber-600 text-white shadow-md shadow-amber-600/30",
                danger: "border-transparent bg-red-600 text-white shadow-md shadow-red-600/30",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
)

export { badgeVariants }
export type BadgeVariants = VariantProps<typeof badgeVariants>
