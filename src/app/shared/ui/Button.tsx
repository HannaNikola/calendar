import { type VariantProps, cva } from "class-variance-authority";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../utils/cn";

const variantsButton = cva(
  "inline-flex items-center justify-center whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          " text-main bg-navbar-button hover:bg-navbar-button-hover  rounded-2xl border-sky-dark-border hover:border-sky-hover-medium shadow-sm",
        transper: "text-main  text-sm whitespace-nowrap",
        alert:
          "text-alert-text hover:bg-alert-button-hover bg-alert-button  rounded-2xl border-alert-border hover:border-alert-hover shadow-sm",
        rounded:
          " text-main text-h2 hover:text-white  rounded-lg border-transparent bg-grey-button  hover:bg-gray-hover shadow-sm transition-colors duration-300",
      },
      size: {
        default: "w-[90px] px-4 py-1 ",
        mini: " px-2 py-2 h-[20px] w-[60px]",
        small: " px-3 py-3 h-[20px] w-[70px]",
        medium: "",
        large: "w-[260px] px-4 py-5 ",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof variantsButton> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        {...props}
        className={cn(variantsButton({ variant, size }), className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";






