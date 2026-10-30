import * as React from "react"
import { cn } from "@/src/lib/utils"

interface TitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  className?: string
  noLine?: boolean
}

function Title({
  className,
  noLine = false,
  children,
  ...props
}: TitleProps) {
  return (
    <h2
      data-slot="title"
      className={cn(
        "text-2xl sm:text-3xl lg:text-4xl text-title uppercase font-bold ",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  )
}

export { Title }