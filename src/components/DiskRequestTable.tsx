
import { DiskRequest, DiskSchedulingResult } from "@/utils/diskSchedulingAlgorithms";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash } from "lucide-react";

interface DiskRequestTableProps {
  requests: DiskRequest[];
  onRemoveRequest: (id: string) => void;
  result?: DiskSchedulingResult | null;
}

const DiskRequestTable: React.FC<DiskRequestTableProps> = ({
  requests,
  onRemoveRequest,
  result
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Disk Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10"></TableHead>
                <TableHead>Request ID</TableHead>
                <TableHead>Track Position</TableHead>
                {result && <TableHead>Service Order</TableHead>}
                <TableHead className="w-16">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => {
                const serviceOrder = result?.sequence.findIndex(seq => seq.id === request.id);

                return (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: request.color }}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{request.id}</TableCell>
                    <TableCell>{request.position}</TableCell>
                    {result && (
                      <TableCell className="font-mono">
                        {serviceOrder !== undefined && serviceOrder >= 0 ? serviceOrder + 1 : "-"}
                      </TableCell>
                    )}
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveRequest(request.id)}
                        className="hover:bg-red-100 hover:text-red-600"
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default DiskRequestTable;
