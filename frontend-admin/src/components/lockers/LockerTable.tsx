import { useState } from "react";
import { MoreHorizontal, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableStatus } from "@/components/ui/table-status";
import { useLockers } from "@/hooks/useLockers";
import { LockerDialog } from "./LockerDialog";
import type { Database } from "@/types/database.types";

type LockerRow = Database["public"]["Tables"]["lockers"]["Row"];

const mappaStati: Record<LockerRow["stato"], string> = {
  libero: "Libero",
  occupato: "Occupato",
  manutenzione: "Manutenzione",
  fuori_servizio: "Fuori servizio",
};

export function LockerTable() {
  const { data: elencoLockers, isLoading, isError, error } = useLockers();
  const [selezionato, setSelezionato] = useState<LockerRow | null>(null);
  const [aperto, setAperto] = useState(false);

  return (
    <>
      <div className="mb-4">
        <Button
          onClick={() => {
            setSelezionato(null);
            setAperto(true);
          }}
        >
          Nuovo armadietto
        </Button>
      </div>

      <div className="max-h-[600px] overflow-y-auto rounded-md border">
        <Table>
          <TableHeader className="sticky top-0 bg-background">
            <TableRow>
              <TableHead>Numero</TableHead>
              <TableHead>Stato</TableHead>
              <TableHead>Utente assegnato</TableHead>
              <TableHead>Posizione</TableHead>
              <TableHead>QR Code</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableStatus
              colSpan={6}
              isLoading={isLoading}
              isError={isError}
              error={error}
              isEmpty={!elencoLockers?.length}
              emptyMessage="Nessun armadietto trovato"
            >
              {elencoLockers?.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="font-medium">{l.numero}</TableCell>
                  <TableCell>{mappaStati[l.stato]}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {l.user_id?.slice(0, 8) ?? "-"}
                  </TableCell>
                  <TableCell>{l.posizione ?? "-"}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {l.qr_code}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setSelezionato(l);
                            setAperto(true);
                          }}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Modifica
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

      <LockerDialog
        open={aperto}
        onOpenChange={setAperto}
        locker={selezionato}
      />
    </>
  );
}
