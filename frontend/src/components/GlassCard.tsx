import { HTMLAttributes } from "react";
import clsx from "clsx";

type Props = HTMLAttributes<HTMLDivElement>;

export default function GlassCard({ className, ...props }: Props) {
  return (
    <div
      className={clsx(
        "rounded-[28px] border border-white/15 bg-white/10 backdrop-blur-2xl shadow-glass",
        className
      )}
      {...props}
    />
  );
}
