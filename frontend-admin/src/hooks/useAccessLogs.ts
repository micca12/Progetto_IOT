import { useQuery } from "@tanstack/react-query"
import { supabase } from "@/lib/supabaseClient"
import type { Database } from "@/types/database.types"

type AccessLogRow = Database["public"]["Tables"]["access_logs"]["Row"]

export function useAccessLogs(limit = 200) {
  return useQuery({
    queryKey: ["access_logs", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("access_logs")
        .select("*")
        .order("timestamp", { ascending: false })
        .limit(limit)
      if (error) throw error
      return data as AccessLogRow[]
    },
  })
}