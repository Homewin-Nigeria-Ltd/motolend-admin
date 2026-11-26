import { api } from "@/lib/api/client"
import { settingsEndpoints } from "@/features/settings/api/endpoints"
import type {
  CreditCheckSettingApiResponse,
  StatementCheckSettingApiResponse,
  UpdateCreditCheckSettingInput,
  UpdateStatementCheckSettingInput,
} from "@/features/settings/types"

export const settingsMutations = {
  updateCreditCheck: {
    mutationFn: (input: UpdateCreditCheckSettingInput) =>
      api.post<CreditCheckSettingApiResponse, UpdateCreditCheckSettingInput>(
        settingsEndpoints.creditCheck,
        input,
      ),
  },
  updateStatementCheck: {
    mutationFn: (input: UpdateStatementCheckSettingInput) =>
      api.post<
        StatementCheckSettingApiResponse,
        UpdateStatementCheckSettingInput
      >(settingsEndpoints.statementCheck, input),
  },
} as const
