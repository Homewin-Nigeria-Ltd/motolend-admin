"use client"

import { BackLink } from "@/components/back-link"
import { AppLoader } from "@/components/ui/app-loader"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useMandateProviderSetting } from "@/features/settings/hooks/use-mandate-provider-setting"
import { useUpdateMandateProviderSetting } from "@/features/settings/hooks/use-update-mandate-provider-setting"
import {
  MANDATE_PROVIDER_OPTIONS,
  type MandateProvider,
} from "@/features/settings/types"
import { cn } from "@/lib/utils"

function formatUpdatedAt(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  const datePart = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)

  const timePart = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date)

  return `${datePart} at ${timePart}`
}

function providerLabel(provider: MandateProvider) {
  return (
    MANDATE_PROVIDER_OPTIONS.find((option) => option.value === provider)
      ?.label ?? provider
  )
}

export function MandateProviderSettingsSection() {
  const { data, isPending, isError } = useMandateProviderSetting()
  const { updateMandateProviderSetting, isPending: isUpdating } =
    useUpdateMandateProviderSetting()

  if (isPending) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center bg-background p-6">
        <AppLoader spinnerClassName="size-8" />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-background p-4 md:p-6">
        <div className="mb-4">
          <BackLink href="/settings" label="Settings" />
        </div>
        <div className="rounded-2xl border border-border bg-background p-6 text-sm text-destructive">
          Could not load mandate provider setting.
        </div>
      </div>
    )
  }

  const selectedProvider = data.provider ?? "monnify"

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background p-4 md:p-6">
      <div className="mb-4">
        <BackLink href="/settings" label="Settings" />
      </div>

      <div className="rounded-2xl border border-border bg-background p-5 md:p-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Mandate Provider
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {data.description ||
                "Choose which provider handles new mandate requests. Unset defaults to Monnify."}
            </p>
          </div>

          <RadioGroup
            value={selectedProvider}
            disabled={isUpdating}
            onValueChange={(value) => {
              if (value !== "paystack" && value !== "monnify") {
                return
              }

              if (value === selectedProvider) {
                return
              }

              void updateMandateProviderSetting({ provider: value })
            }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {MANDATE_PROVIDER_OPTIONS.map((option) => {
              const isSelected = selectedProvider === option.value

              return (
                <label
                  key={option.value}
                  htmlFor={`mandate-provider-${option.value}`}
                  className={cn(
                    "flex cursor-pointer items-start justify-between gap-3 rounded-xl border px-4 py-3 transition-colors",
                    isSelected
                      ? "border-foreground/20 bg-background"
                      : "border-transparent bg-muted hover:bg-muted/80",
                    isUpdating && "pointer-events-none opacity-60",
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      {option.label}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </div>
                  <RadioGroupItem
                    id={`mandate-provider-${option.value}`}
                    value={option.value}
                    aria-label={`Select ${option.label}`}
                  />
                </label>
              )
            })}
          </RadioGroup>

          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Active provider</dt>
              <dd className="mt-1 font-medium text-foreground">
                {providerLabel(selectedProvider)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Last updated</dt>
              <dd className="mt-1 font-medium text-foreground">
                {formatUpdatedAt(data.updated_at)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
