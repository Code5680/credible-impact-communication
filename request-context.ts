export type AppRole =
  | "ADMIN"
  | "ESG_MANAGER"
  | "COMMUNICATIONS_MANAGER"
  | "REVIEWER"
  | "LEGAL_COMPLIANCE_REVIEWER"
  | "EXTERNAL_CONSULTANT"
  | "READ_ONLY";

export function demoRequestContext() {
  return {
    userId: "usr_demo",
    organizationId: "org_demo",
    workspaceId: "wrk_demo",
    roles: ["ADMIN", "LEGAL_COMPLIANCE_REVIEWER"] as AppRole[]
  };
}
