import { cn } from '@/utilities/ui'
import { ArrowUpRightMicro } from '@medusajs/icons'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import { LucideIcon } from 'lucide-react'
import * as React from 'react'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer",
  {
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
    variants: {
      size: {
        clear: '',
        default: 'h-12 px-4 py-2',
        sm: 'h-8 rounded-md gap-1.5 px-3',
        lg: 'h-13 rounded-md px-6',
        icon: 'size-9',
      },
      variant: {
        default:
          'bg-primary text-primary-forground shadow-xs hover:bg-backgroundTheme hover:text-white rounded-full',
        destructive:
          'bg-destructive rounded-full text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border rounded-full bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'rounded-full bg-backgroundTheme text-white shadow-xs hover:bg-primary hover:text-black text-base',
        ghost:
          'rounded-full hover:bg-primary/40 hover:text-primary-foreground dark:hover:bg-accent/50',
        link: 'rounded-full text-primary underline-offset-4 hover:underline',
        postfixIcon:
          'group bg-primary rounded-full font-semibold text-primary-foreground shadow-xs hover:bg-backgroundTheme hover:text-secondary duration-500 [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4 [&_svg]:shrink-0 h-12 pl-4 pr-2 py-2',
      },
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  ref?: React.Ref<HTMLButtonElement>
  postfixIcon?: LucideIcon
  iconClassName?: string
}

const CustomButton: React.FC<ButtonProps> = ({
  asChild = false,
  className,
  size,
  variant,
  ref,
  postfixIcon,
  iconClassName,
  children,
  ...props
}) => {
  const PostfixIcon = variant === 'postfixIcon' && !postfixIcon ? ArrowUpRightMicro : postfixIcon

  const renderIcon = (Icon: LucideIcon | undefined, isPrefix: boolean, iconClassName?: string) => {
    if (!Icon) return null
    return (
      <span
        className={cn(
          'relative p-1 bg-black text-white border border-black group-hover:bg-white group-hover:text-black rounded-full overflow-hidden order-last',
          iconClassName,
        )}
      >
        <Icon className="h-6 w-6 transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:opacity-0" />
        <Icon className="absolute inset-0 h-6 w-6 transition-all duration-700 ease-out -translate-x-5 translate-y-5 opacity-0 group-hover:translate-x-1/4 group-hover:translate-y-1/4 group-hover:opacity-100" />
      </span>
    )
  }

  const Comp = asChild ? Slot : 'button'
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
      {children}
      {/* @ts-ignore */}
      {renderIcon(PostfixIcon, false, iconClassName)}
    </Comp>
  )
}

export { CustomButton, buttonVariants }
