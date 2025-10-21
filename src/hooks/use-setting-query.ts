import { useQuery } from '@tanstack/react-query'
import { getSettings } from '@/actions/setting.action'

export const useSettingsQuery = () => {
  return useQuery({
    queryKey: ['settings'],
    queryFn: getSettings,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  })
}
