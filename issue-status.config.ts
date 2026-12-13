import { defineConfig } from "issue-status";
import { github } from "issue-status/providers";

// The colours of the CCEU website (website/src/styles/tokens.css in CCEU-Minecraft-Network):
// one dark theme with the gold accent, so light mode uses the same values.
const cceu = {
  background: "#0e1116",
  foreground: "#e8ecf1",
  card: "#161b22",
  muted: "#262e39",
  mutedForeground: "#9aa6b5",
  operational: "#4cc26b",
  degraded: "#f2b233",
  partialOutage: "#f08a3c",
  majorOutage: "#f06c6c",
  unknown: "#9aa6b5",
  maintenance: "#6ea8fe",
};

export default defineConfig({
  name: "CCEU Network Status",
  description:
    "Live status of the CCEU Minecraft network (cceu.eu): network, lobby, CityBuild and website, incidents and scheduled maintenance.",
  logo: "./public/logo.svg",
  favicon: "./public/favicon.png",
  theme: { light: cceu, dark: cceu },
  css: "./theme.css",
  // Components and incidents are the issues of this repository (labels in README.md). The page
  // reads them in the visitor's browser, so a label change shows up without a new build
  // (browsers cache the answer for 10 minutes).
  provider: github({
    owner: "CCEU-code-crafting",
    repo: "status.cceu.eu",
    historyDays: 14,
  }),
});
