export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export const APP_NAME = "Credible Impact Communication";

export const riskColorMap: Record<RiskLevel, string> = {
  LOW: "emerald",
  MEDIUM: "amber",
  HIGH: "orange",
  CRITICAL: "red",
};
