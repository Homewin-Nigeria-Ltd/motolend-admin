import { queryOptions } from "@tanstack/react-query"

import { api } from "@/lib/api/client"
import { settingsEndpoints } from "@/features/settings/api/endpoints"
import { settingsKeys } from "@/features/settings/api/keys"
import type {
  CreditCheckSetting,
  CreditCheckSettingApiResponse,
  MandateProvider,
  MandateProviderSetting,
  MandateProviderSettingApiResponse,
  StatementCheckSetting,
  StatementCheckSettingApiResponse,
} from "@/features/settings/types"

function normalizeMandateProvider(value: unknown): MandateProvider {
  return value === "paystack" ? "paystack" : "monnify"
}

async function fetchCreditCheckSetting(): Promise<CreditCheckSetting> {
  const response = await api.get<CreditCheckSettingApiResponse>(
    settingsEndpoints.creditCheck,
  )

  return response.data
}

async function fetchStatementCheckSetting(): Promise<StatementCheckSetting> {
  const response = await api.get<StatementCheckSettingApiResponse>(
    settingsEndpoints.statementCheck,
  )

  return response.data
}

async function fetchMandateProviderSetting(): Promise<MandateProviderSetting> {
  const response = await api.get<MandateProviderSettingApiResponse>(
    settingsEndpoints.mandateProvider,
  )

  return {
    ...response.data,
    provider: normalizeMandateProvider(response.data?.provider),
  }
}

export const settingsQueries = {
  creditCheck: () =>
    queryOptions({
      queryKey: settingsKeys.creditCheck(),
      queryFn: fetchCreditCheckSetting,
      staleTime: 60_000,
    }),

  statementCheck: () =>
    queryOptions({
      queryKey: settingsKeys.statementCheck(),
      queryFn: fetchStatementCheckSetting,
      staleTime: 60_000,
    }),

  mandateProvider: () =>
    queryOptions({
      queryKey: settingsKeys.mandateProvider(),
      queryFn: fetchMandateProviderSetting,
      staleTime: 60_000,
    }),
}
