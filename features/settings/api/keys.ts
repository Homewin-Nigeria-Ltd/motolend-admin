export const settingsKeys = {
  all: ["settings"] as const,
  creditCheck: () => [...settingsKeys.all, "credit-check"] as const,
  statementCheck: () => [...settingsKeys.all, "statement-check"] as const,
  mandateProvider: () => [...settingsKeys.all, "mandate-provider"] as const,
}
