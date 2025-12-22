import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/ui';

const buttonVariants = cva(
  'cursor-pointer inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:ring-offset-stone-950 dark:focus-visible:ring-stone-300',
  {
    variants: {
      variant: {
        default: 'bg-orange-600 text-stone-50 hover:bg-orange-600/90 dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-50/90',
        black: 'bg-stone-800 text-stone-50',
        destructive: 'bg-red-500 text-stone-50 hover:bg-red-500/90 dark:bg-red-900 dark:text-stone-50 dark:hover:bg-red-900/90',
        'destructive-outline': 'border border-red-500 text-red-500 hover:border-red-500/90 dark:border-red-900 dark:text-red-900 dark:hover:border-red-900/90',
        'brand-outline': 'border border-orange-600 text-orange-600 hover:border-orange-500 hover:text-orange-500 dark:border-orange-600 dark:text-orange-600 dark:hover:border-orange-600/90',
        outline: 'border border-stone-300 hover:border-stone-900 hover:text-stone-900 dark:border-orange-500 dark:hover:bg-orange-400 dark:hover:text-orange-400',
        secondary: 'bg-stone-100 text-stone-900 hover:bg-stone-100/80 dark:bg-stone-800 dark:text-stone-50 dark:hover:bg-stone-800/80',
        ghost: 'hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-stone-50',
        link: 'text-stone-900 underline-offset-4 hover:underline dark:text-stone-50',
        undecorated: '',
      },
      size: {
        default: 'h-10 px-4 py-2',
        lg: 'h-11 rounded-md px-8',
        sm: 'h-9 rounded-md px-3',
        xs: 'h-6 rounded-sm px-1.5 text-xs',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export type ButtonProps =
  React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> &
  { asChild?: boolean };

const Button = ({ className, variant, size, asChild = false, ...props }: ButtonProps) => {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
Button.displayName = 'Button'

export { Button, buttonVariants }
