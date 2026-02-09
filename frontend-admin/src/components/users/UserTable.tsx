import { useState } from "react"
import { MoreHorizontal, Pencil, UserCheck, UserX } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TableStatus } from "@/components/ui/table-status"
import { useUsers, useUpdateUser } from "@/hooks/useUsers"
import { UserDialog } from "./UserDialog"
import type { Database } from "@/types/database.types"

type UserRow = Database["public"]["Tables"]["users"]["Row"]

export function UserTable() {
  const { data: utenti, isLoading, isError, error } = useUsers()
  const toggleMutation = useUpdateUser()
  const [utenteSelezionato, setUtenteSelezionato] = useState<UserRow | null>(null)
  const [mostraDialog, setMostraDialog] = useState(false)

  const apriModifica = (u: UserRow) => {
    setUtenteSelezionato(u)
    setMostraDialog(true)
  }

  const cambiaStato = (u: UserRow) => {
    toggleMutation.mutate({ id: u.id, attivo: !u.attivo })
  }

  return (
    <>
      <div className="mb-4">
        <Button
          onClick={() => {
            setUtenteSelezionato(null)
            setMostraDialog(true)
          }}
        >
          Nuovo utente
        </Button>
      </div>

      <div className="max-h-[600px] overflow-y-auto rounded-md border">
        <Table>
          <TableHeader className="sticky top-0 bg-background">
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Cognome</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Badge UID</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableStatus
              colSpan={7}
              isLoading={isLoading}
              isError={isError}
              error={error}
              isEmpty={!utenti?.length}
              emptyMessage="Nessun utente trovato"
            >
              {utenti?.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>{u.nome}</TableCell>
                  <TableCell>{u.cognome}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.tipo}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {u.badge_uid ?? "-"}
                  </TableCell>
                  <TableCell className={u.attivo ? "text-green-600" : "text-red-500"}>
                    {u.attivo ? "Attivo" : "Disattivato"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => apriModifica(u)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Modifica
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => cambiaStato(u)}>
                          {u.attivo ? (
                            <>
                              <UserX className="mr-2 h-4 w-4" />
                              Disattiva
                            </>
                          ) : (
                            <>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Attiva
                            </>
                          )}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableStatus>
          </TableBody>
        </Table>
      </div>

      <UserDialog open={mostraDialog} onOpenChange={setMostraDialog} user={utenteSelezionato} />
    </>
  )
}
