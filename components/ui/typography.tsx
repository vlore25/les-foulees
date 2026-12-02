import * as React from "react"
import { cn } from "@/src/lib/utils"

export const Title1 = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
  <h1 ref={ref} className={cn("text-2xl sm:text-3xl lg:text-4xl font-black tracking-wide text-primary", className)} {...props} />
))
Title1.displayName = "Title1"

export const Title2 = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
  <h2 ref={ref} className={cn("text-xl sm:text-2xl lg:text-3xl text-primary first-letter:uppercase font-extralight tracking-wide", className)} {...props} />
))
Title2.displayName = "Title2"

export const Title3 = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("text-2xl sm:text-3xl lg:text-4xl text-title first-letter:uppercase font-extralight tracking-wide", className)} {...props} />
))
Title3.displayName = "Title3"

export const Title4 = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
  <h4 ref={ref} className={cn("text-lg sm:text-xl lg:text-2xl text-title first-letter:uppercase font-extralight tracking-wide ", className)} {...props} />
))
Title4.displayName = "Title4"

export const BodyP = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("sm:text-lg font-medium leading-relaxed", className)} {...props} />
))
BodyP.displayName = "BodyP"

export const BodyDetail = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn("text-xs font-semibold text-muted-foreground italic", className)} {...props} />
))
BodyDetail.displayName = "BodyDetail"

export const BodyDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground font-normal leading-relaxed max-w-3xl", className)} {...props} />
))
BodyDescription.displayName = "BodyDescription"

export const tableDt = "text-sm text-muted-foreground"
export const tableDd = "text-base font-medium text-foreground"