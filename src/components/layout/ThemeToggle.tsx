"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";
import type { Copy } from "@/lib/copy";

type Props = { copy: Copy };

export function ThemeToggle({ copy }: Props) {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted ? theme === "dark" : true;
  const label = isDark ? copy.theme_label_to_light : copy.theme_label_to_dark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      suppressHydrationWarning
      className="inline-flex h-8 w-8 items-center justify-center border"
      style={{
        borderColor: "var(--color-border)",
        color: "var(--color-ink-muted)",
      }}
    >
      <span suppressHydrationWarning>
        {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
      </span>
    </button>
  );
}
