import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",

        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",

        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",

        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",

        ghost:
          "hover:bg-accent hover:text-accent-foreground",

        link:
          "text-primary underline-offset-4 hover:underline",

        premium:
          "group relative overflow-hidden font-bold tracking-tight " +
          "transition-all duration-300 ease-out " +
          "hover:scale-[1.03] active:scale-[0.97] " +
          "shadow-[0_4px_16px_rgba(25,52,134,0.15)] " +
          "[&_svg]:size-5 " +
          "[&_svg]:transition-transform " +
          "[&_svg]:duration-300 " +
          "[&_svg]:ease-out " +
          "group-hover:[&_svg]:translate-x-1",
      },

      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        xl: "h-12 rounded-xl px-6 py-3",
        icon: "h-9 w-9",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    if (variant === "premium") {
      return (
        <Comp
          ref={ref}
          className={cn(
            buttonVariants({
              variant,
              size,
              className,
            }),
          )}
          style={{
            background:
              "linear-gradient(122deg, #FAF9F1 28%, #D4EBFF 100%)",
            color: "#193486",
            borderRadius: "12px",
          }}
          {...props}
        >
          {/* Animated gradient border */}
          <span
            className="
              pointer-events-none
              absolute
              inset-0
              rounded-[12px]
              opacity-70
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
            style={{
              padding: "1px",
              background:
                "linear-gradient(120deg, rgba(112,141,196,0.8), rgba(255,255,255,0.95), rgba(79,195,247,0.7), rgba(112,141,196,0.8))",
              backgroundSize: "300% 300%",
              animation: "premiumBorder 5s ease infinite",
            }}
          >
            <span
              className="
                block
                h-full
                w-full
                rounded-[11px]
              "
              style={{
                background:
                  "linear-gradient(122deg, #FAF9F1 28%, #D4EBFF 100%)",
              }}
            />
          </span>

          {/* Glass highlight */}
          <span
            className="
              pointer-events-none
              absolute
              inset-0
              rounded-xl
              bg-gradient-to-br
              from-white/60
              via-white/10
              to-transparent
              opacity-40
              transition-opacity
              duration-300
              group-hover:opacity-80
            "
          />

          {/* Hover glow */}
          <span
            className="
              pointer-events-none
              absolute
              -inset-2
              rounded-2xl
              bg-[#8CC8FF]/25
              blur-xl
              opacity-0
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
          />

          {/* Subtle shine */}
          <span
            className="
              pointer-events-none
              absolute
              inset-y-0
              -left-full
              w-1/2
              skew-x-[-20deg]
              bg-gradient-to-r
              from-transparent
              via-white/40
              to-transparent
              transition-all
              duration-700
              group-hover:left-[130%]
            "
          />

          {/* Button content */}
          <span className="relative z-10 flex items-center gap-2">
            {children}
          </span>
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            className,
          }),
        )}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
