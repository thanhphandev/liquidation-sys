"use client"

import { ComponentProps, useState } from "react"
import { cn } from "@/lib/utils"
import { EyeClosedIcon, EyeIcon } from "lucide-react";

function InputPassword({ className, ...props }: ComponentProps<"input">) {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <div className="relative">
      <input
        data-slot="input"
        className={cn(
          "border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className
        )}
        {...props}
        type={isHidden ? "password" : "text"}
      />
      <button
        type="button"
        className="absolute top-0.5 right-0.5 cursor-pointer p-1 hover:bg-gray-300 rounded-md transition-colors"
        onClick={() => setIsHidden(e => !e)}
      >
        {
          isHidden
            ?
            <EyeClosedIcon />
            :
            <EyeIcon />
        }
      </button>
    </div>
  )
}

export { InputPassword }

