import { cva, type VariantProps } from 'class-variance-authority'

export const buttonStyles = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-ink text-paper hover:bg-plum hover:text-on-plum',
        accent: 'bg-plum text-on-plum hover:bg-ink hover:text-paper',
        secondary: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper',
        ghost: 'text-ink hover:bg-ink/10',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-12 px-6 text-base',
        lg: 'h-14 px-8 text-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export type ButtonStyleProps = VariantProps<typeof buttonStyles>
