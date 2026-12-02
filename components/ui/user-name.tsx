import * as React from "react"
import { cn } from "@/src/lib/utils"
import { BodyP } from "./typography";

interface UserNameProps extends React.HTMLAttributes<HTMLSpanElement> {
  name?: string | null
  lastname?: string | null
}

export function UserName({ name, lastname, className, ...props }: UserNameProps) {
  if (!name && !lastname) return null;

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)} {...props}>
      {name && <BodyP className="font-normal capitalize">{name}</BodyP>}
      {lastname && <BodyP className="font-semibold uppercase">{lastname}</BodyP>}
    </span>
  )
}
