"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { settingsKeys } from "@/features/settings/api/keys"
import { settingsMutations } from "@/features/settings/api/mutations"
import type { UpdateMandateProviderSettingInput } from "@/features/settings/types"
import { ApiError } from "@/lib/api/client"
import { toast } from "@/lib/toast"

export function useUpdateMandateProviderSetting() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    ...settingsMutations.updateMandateProvider,
    onSuccess: (response) => {
      void queryClient.invalidateQueries({
        queryKey: settingsKeys.mandateProvider(),
      })
      toast.success(response.message ?? "Mandate provider updated")
    },
    onError: (error) => {
      const message =
        error instanceof ApiError
          ? error.message
          : "Failed to update mandate provider. Please try again."
      toast.error(message)
    },
  })

  return {
    updateMandateProviderSetting: (input: UpdateMandateProviderSettingInput) =>
      mutation.mutateAsync(input),
    isPending: mutation.isPending,
  }
}
