"use client"

import { useStatementCheckSetting } from "@/features/settings/hooks/use-statement-check-setting"
import { useUpdateStatementCheckSetting } from "@/features/settings/hooks/use-update-statement-check-setting"
import { BackLink } from "@/components/back-link"
import { AppLoader } from "@/components/ui/app-loader"
import { Switch } from "@/components/ui/switch"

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

export function StatementCheckSettingsSection() {
  const { data, isPending, isError } = useStatementCheckSetting()
  const { updateStatementCheckSetting, isPending: isUpdating } =
    useUpdateStatementCheckSetting()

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
          Could not load statement check setting.
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-background p-4 md:p-6">
      <div className="mb-4">
        <BackLink href="/settings" label="Settings" />
      </div>

      <div className="rounded-2xl border border-border bg-background p-5 md:p-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Statement Check
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {data.description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-xl border border-border px-4 py-3">
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-medium text-foreground">
                Enable account statement checks
              </p>
              <p className="text-sm text-muted-foreground">
                {data.enabled
                  ? "Account statement checks are currently enabled for loan applications."
                  : "Account statement checks are currently disabled for loan applications."}
              </p>
            </div>
            <Switch
              checked={data.enabled}
              disabled={isUpdating}
              aria-label="Statement check enabled"
              onCheckedChange={(enabled) => {
                void updateStatementCheckSetting({ enabled })
              }}
            />
          </div>

          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Status</dt>
              <dd className="mt-1 font-medium text-foreground">
                {data.enabled ? "Enabled" : "Disabled"}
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
