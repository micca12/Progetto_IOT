import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/lib/supabaseClient"
import type { Database } from "@/types/database.types"

type LockerRow = Database["public"]["Tables"]["lockers"]["Row"]
type LockerInsert = Database["public"]["Tables"]["lockers"]["Insert"]
type LockerUpdate = Database["public"]["Tables"]["lockers"]["Update"]

export function useLockers() {
  return useQuery({
    queryKey: ["lockers"],
    queryFn: async (): Promise<LockerRow[]> => {
      const { data, error } = await supabase
        .from("lockers")
        .select("*")
        .order("numero", { ascending: true })
      if (error) throw error
      console.log("locker ok", data)
      return data
    },
  })
}

// crea nuovo locker
export function useCreateLocker() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (locker: LockerInsert) => {
      const { data, error } = await supabase
        .from("lockers")
        .insert(locker)
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["lockers"] })
    },
  })
}

export function useUpdateLocker() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...dati }: LockerUpdate & { id: number }) => {
      const { data, error } = await supabase
        .from("lockers")
        .update(dati)
        .eq("id", id)
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["lockers"] })
    },
  })
}
