import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article" | "header" | "footer" | "main";
}

export const Container = ({
  as: Tag = "div",
  className,
  children,
  ...props
}: ContainerProps) => {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8", className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
