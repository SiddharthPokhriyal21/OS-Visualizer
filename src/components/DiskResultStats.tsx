
import { DiskSchedulingResult, DiskSchedulingAlgorithmType } from "@/utils/diskSchedulingAlgorithms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HardDrive, Clock, BarChart3 } from "lucide-react";

interface DiskResultStatsProps {
  result: DiskSchedulingResult;
  algorithm: DiskSchedulingAlgorithmType;
  initialPosition: number;
}

const DiskResultStats: React.FC<DiskResultStatsProps> = ({
  result,
  algorithm,
  initialPosition
}) => {
  const algorithmNames = {
    fcfs: "First Come First Served (FCFS)",
    sstf: "Shortest Seek Time First (SSTF)",
    scan: "SCAN (Elevator)",
    cscan: "C-SCAN (Circular SCAN)",
    look: "LOOK",
    clook: "C-LOOK (Circular LOOK)"
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Algorithm Results: {algorithmNames[algorithm]}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Seek Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{result.totalSeekTime}</div>
                <p className="text-xs text-muted-foreground">
                  track movements
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Seek Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{result.averageSeekTime.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground">
                  tracks per request
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Requests Served</CardTitle>
                <HardDrive className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{result.sequence.length}</div>
                <p className="text-xs text-muted-foreground">
                  total requests
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Algorithm Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p><strong>Algorithm:</strong> {algorithmNames[algorithm]}</p>
            <p><strong>Initial Head Position:</strong> Track {initialPosition}</p>
            <p><strong>Final Head Position:</strong> Track {result.seekSequence[result.seekSequence.length - 1]}</p>
            <p><strong>Total Head Movements:</strong> {result.seekSequence.length - 1}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DiskResultStats;
