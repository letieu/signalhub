"use client";

import * as React from "react";
import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Tabs, TabsList, TabsTrigger } from "@radix-ui/react-tabs";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <Tabs
      defaultValue={theme === "system" ? "system" : theme}
      onValueChange={(val) => setTheme(val)}
      className="h-6"
    >
      <TabsList className="flex gap-0.5 rounded-md bg-sidebar p-0.5 border border-input/50">
        <TabsTrigger
          value="light"
          className="flex items-center justify-center rounded-sm p-1 data-[state=active]:bg-background data-[state=active]:shadow-sm"
        >
          <Sun className="h-3 w-3" />
          <span className="sr-only">Light</span>
        </TabsTrigger>

        <TabsTrigger
          value="dark"
          className="flex items-center justify-center rounded-sm p-1 data-[state=active]:bg-background data-[state=active]:shadow-sm"
        >
          <Moon className="h-3 w-3" />
          <span className="sr-only">Dark</span>
        </TabsTrigger>

        <TabsTrigger
          value="system"
          className="flex items-center justify-center rounded-sm p-1 data-[state=active]:bg-background data-[state=active]:shadow-sm"
        >
          <Laptop className="h-3 w-3" />
          <span className="sr-only">System</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
