import type { IconName } from "@/components/ui/icons"

export type SettingsItemId =
  | "credit-check"
  | "statement-check"
  | "mandate-provider"
  | "role-permissions"
  | "channel"
  | "sms"

export type MandateProvider = "paystack" | "monnify"

export type SettingsItem = {
  id: SettingsItemId
  title: string
  description: string
  icon: IconName
  iconVariant?: "default" | "danger"
  iconPlain?: boolean
  href: string
}

export type CreditCheckSetting = {
  key: string
  enabled: boolean
  description: string
  updated_at: string
  updated_by: string | null
}

export type CreditCheckSettingApiResponse = {
  status?: string
  success?: boolean
  message?: string
  data: CreditCheckSetting
}

export type UpdateCreditCheckSettingInput = {
  enabled: boolean
}

export type StatementCheckSetting = {
  key: string
  enabled: boolean
  description: string
  updated_at: string
  updated_by: string | null
}

export type StatementCheckSettingApiResponse = {
  status?: string
  success?: boolean
  message?: string
  data: StatementCheckSetting
}

export type UpdateStatementCheckSettingInput = {
  enabled: boolean
}

export type MandateProviderSetting = {
  key: string
  provider: MandateProvider | null
  description: string
  updated_at: string
  updated_by: string | null
}

export type MandateProviderSettingApiResponse = {
  status?: string
  success?: boolean
  message?: string
  data: MandateProviderSetting
}

export type UpdateMandateProviderSettingInput = {
  provider: MandateProvider
}

export const MANDATE_PROVIDER_OPTIONS: {
  value: MandateProvider
  label: string
  description: string
}[] = [
  {
    value: "monnify",
    label: "Monnify",
    description: "Default. New mandate requests use Monnify when unset.",
  },
  {
    value: "paystack",
    label: "Paystack",
    description: "Route new mandate requests through Paystack.",
  },
]

export const SETTINGS_LEFT_COLUMN: SettingsItem[] = [
  {
    id: "credit-check",
    title: "Credit Check",
    description:
      "Control whether credit checks run during loan applications.",
    icon: "fileText",
    iconPlain: true,
    href: "/settings/credit-check",
  },
  {
    id: "statement-check",
    title: "Statement Check",
    description:
      "Control whether account statement checks run during loan applications.",
    icon: "fileSpreadsheet",
    iconPlain: true,
    href: "/settings/statement-check",
  },
  {
    id: "mandate-provider",
    title: "Mandate Provider",
    description:
      "Choose which provider handles new mandate requests (Monnify or Paystack).",
    icon: "revenue",
    iconPlain: true,
    href: "/settings/mandate-provider",
  },
]

export const SETTINGS_RIGHT_COLUMN: SettingsItem[] = [
  {
    id: "role-permissions",
    title: "Roles & Permissions",
    description:
      "Manage user roles and control access levels across the admin dashboard.",
    icon: "shield",
    iconPlain: true,
    href: "/settings/role-permissions",
  },
  {
    id: "channel",
    title: "Channel",
    description:
      "Turn API partners on or off for KYC, credit, banking, deposits and withdrawals.",
    icon: "link",
    iconPlain: true,
    href: "/settings/channel",
  },
  {
    id: "sms",
    title: "SMS",
    description:
      "Connect your SMS partner and edit automated messages by loan status.",
    icon: "messageCircle",
    iconPlain: true,
    href: "/settings/sms",
  },
]
