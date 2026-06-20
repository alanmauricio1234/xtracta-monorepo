import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
// Ruta ajustada a nuestra nueva carpeta lib
import { cn } from "./lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default: "bg-azul-default text-white hover:bg-azul-hover shadow-sm",
        cta: cn(
          "text-white font-medium text-[12px] tracking-wide uppercase font-inter",
          "rounded-[28px] border-none",
          "bg-[radial-gradient(116.67%_116.67%_at_50%_125%,#3793EF_0%,#0017E4_100%)]",
          "shadow-[inset_0px_1px_5px_rgba(255,255,255,0.2),inset_0px_1px_4px_rgba(0,0,0,0.5),0px_4px_10px_rgba(0,23,228,0.3)]",
          "hover:brightness-110 hover:shadow-[inset_0px_1px_5px_rgba(255,255,255,0.3),inset_0px_1px_4px_rgba(0,0,0,0.4),0px_6px_15px_rgba(0,23,228,0.4)]",
          "active:brightness-90 active:scale-[0.95]"
        ),
        outline: "rounded-full border-2 border-azul-default text-azul-default bg-transparent hover:bg-azul-light",
        ghost: "hover:bg-gray-100 hover:text-text-main text-text-muted",
        danger: "bg-red-500 text-white hover:bg-red-600",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-10 text-base",
        icon: "h-10 w-10",
        figma: "w-[64px] h-[24px] text-[10px]", 
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }