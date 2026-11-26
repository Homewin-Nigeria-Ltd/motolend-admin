"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { settingsKeys } from "@/features/settings/api/keys"
import { settingsMutations } from "@/features/settings/api/mutations"
import type { UpdateStatementCheckSettingInput } from "@/features/settings/types"
import { ApiError } from "@/lib/api/client"
import { toast } from "@/lib/toast"

export function useUpdateStatementCheckSetting() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...settingsMutations.updateStatementCheck,
    onSuccess: (response) => {
      void queryClient.invalidateQueries({
        queryKey: settingsKeys.statementCheck(),
      })
      toast.success(response.message ?? "Statement check setting updated")
    },
    onError: (error) => {
      const message =
        error instanceof ApiError
          ? error.message
          : "Failed to update statement check setting. Please try again."
      toast.error(message)
    },
  })

  return {
    updateStatementCheckSetting: (input: UpdateStatementCheckSettingInput) =>
      mutation.mutateAsync(input),
    isPending: mutation.isPending,
  }
}
