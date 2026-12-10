import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const applyTheme = (theme) => {
  const root = document.documentElement;

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const resolvedTheme = theme === "system" ? systemDark ? "dark" : "light" : theme;

  root.classList.remove("light", "dark");
  root.classList.add(resolvedTheme);
};

export const useThemeStore = create()(persist((set, get) => ({
      theme: "system",

      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },

      initializeTheme: () => {
        const theme = get().theme;
        applyTheme(theme);

        // Listen for OS theme changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        mediaQuery.addEventListener("change", () => {
          if (get().theme === "system") {
            applyTheme("system");
          }
        });
      },
    }),
    {
      name: "theme-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);