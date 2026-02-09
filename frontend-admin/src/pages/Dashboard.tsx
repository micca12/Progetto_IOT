import { format } from "date-fns";
import { it } from "date-fns/locale";
import { Header } from "@/components/layout/Header";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableStatus } from "@/components/ui/table-status";
import { useAccessLogs } from "@/hooks/useAccessLogs";

export default function Dashboard() {
  const { data: listaLog, isLoading, isError, error } = useAccessLogs();

  return (
    <>
      <Header title="Dashboard" />
      <div className="flex-1 space-y-6 p-6">
        <StatsCards />

        <Card>
          <CardHeader>
            <CardTitle>Log accessi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[400px] overflow-y-auto rounded-md border">
              <Table>
                <TableHeader className="sticky top-0 bg-background">
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Utente</TableHead>
                    <TableHead>Armadietto</TableHead>
                    <TableHead>Azione</TableHead>
                    <TableHead>Metodo</TableHead>
                    <TableHead>Esito</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableStatus
                    colSpan={6}
                    isLoading={isLoading}
                    isError={isError}
                    error={error}
                    isEmpty={!listaLog?.length}
                    emptyMessage="Nessun log trovato"
                  >
                    {listaLog?.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-sm">
                          {format(
                            new Date(log.timestamp),
                            "dd/MM/yyyy HH:mm:ss",
                            { locale: it },
                          )}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {log.user_id?.slice(0, 8) ?? "-"}
                        </TableCell>
                        <TableCell>{log.locker_numero ?? "-"}</TableCell>
                        <TableCell>{log.azione}</TableCell>
                        <TableCell>{log.metodo}</TableCell>
                        <TableCell
                          className={
                            log.success ? "text-green-600" : "text-red-500"
                          }
                        >
                          {log.success ? "OK" : "Errore"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableStatus>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
