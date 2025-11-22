
import { useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, HardDrive, Plus, Trash, Play } from "lucide-react";
import { DiskRequest, DiskSchedulingResult, DiskSchedulingAlgorithmType, runDiskSchedulingAlgorithm } from "@/utils/diskSchedulingAlgorithms";
import DiskVisualization from "@/components/DiskVisualization";
import DiskRequestTable from "@/components/DiskRequestTable";
import DiskResultStats from "@/components/DiskResultStats";

const DiskScheduling = () => {
  const [requests, setRequests] = useState<DiskRequest[]>([]);
  const [newRequestPosition, setNewRequestPosition] = useState<string>("");
  const [initialPosition, setInitialPosition] = useState<number>(50);
  const [algorithm, setAlgorithm] = useState<DiskSchedulingAlgorithmType>("fcfs");
  const [result, setResult] = useState<DiskSchedulingResult | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const colors = ["#3B82F6", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6", "#06B6D4", "#F97316"];

  const addRequest = () => {
    const position = parseInt(newRequestPosition);
    if (!isNaN(position) && position >= 0 && position <= 199 && newRequestPosition.trim() !== "") {
      const newRequest: DiskRequest = {
        id: `R${requests.length + 1}`,
        position,
        color: colors[requests.length % colors.length]
      };
      setRequests([...requests, newRequest]);
      setNewRequestPosition("");
    }
  };

  const removeRequest = (id: string) => {
    setRequests(requests.filter(req => req.id !== id));
  };

  const generateRandomRequests = () => {
    const count = Math.floor(Math.random() * 5) + 5; // 5-9 requests
    const newRequests: DiskRequest[] = [];
    for (let i = 0; i < count; i++) {
      newRequests.push({
        id: `R${i + 1}`,
        position: Math.floor(Math.random() * 200),
        color: colors[i % colors.length]
      });
    }
    setRequests(newRequests);
  };

  const runAlgorithm = () => {
    if (requests.length === 0) return;

    setIsAnimating(true);
    const algorithmResult = runDiskSchedulingAlgorithm(requests, initialPosition, algorithm);
    setResult(algorithmResult);

    // Reset animation after a short delay
    setTimeout(() => setIsAnimating(false), 100);
  };

  const clearAll = () => {
    setRequests([]);
    setResult(null);
    setIsAnimating(false);
  };

  return (
    <>
      <AppSidebar />
      <div className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Disk Scheduling Algorithms</h1>
            <p className="text-muted-foreground mt-1">
              Visualize disk scheduling algorithms like FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK
            </p>
          </div>
          <SidebarTrigger>
            <Button variant="outline" size="icon">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </SidebarTrigger>
        </div>

        <div className="grid gap-6">
          {/* Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Disk Scheduling Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="initialPosition">Initial Head Position</Label>
                  <Input
                    id="initialPosition"
                    type="number"
                    min="0"
                    max="199"
                    value={initialPosition}
                    onChange={(e) => setInitialPosition(parseInt(e.target.value) || 0)}
                    placeholder="Head position (0-199)"
                  />
                </div>

                <div>
                  <Label htmlFor="algorithm">Algorithm</Label>
                  <Select value={algorithm} onValueChange={(value: DiskSchedulingAlgorithmType) => setAlgorithm(value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select algorithm" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fcfs">FCFS (First Come First Served)</SelectItem>
                      <SelectItem value="sstf">SSTF (Shortest Seek Time First)</SelectItem>
                      <SelectItem value="scan">SCAN (Elevator)</SelectItem>
                      <SelectItem value="cscan">C-SCAN (Circular SCAN)</SelectItem>
                      <SelectItem value="look">LOOK</SelectItem>
                      <SelectItem value="clook">C-LOOK (Circular LOOK)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="newRequest">Add Request Position</Label>
                  <div className="flex gap-2">
                    <Input
                      id="newRequest"
                      type="number"
                      min="0"
                      max="199"
                      value={newRequestPosition}
                      onChange={(e) => setNewRequestPosition(e.target.value)}
                      placeholder="Position (0-199)"
                      onKeyPress={(e) => e.key === 'Enter' && addRequest()}
                    />
                    <Button onClick={addRequest} size="icon">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button onClick={generateRandomRequests} variant="outline">
                    Generate Random
                  </Button>
                  <Button onClick={runAlgorithm} disabled={requests.length === 0} className="flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    Run Algorithm
                  </Button>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={clearAll} variant="destructive" size="sm">
                  <Trash className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Request Table */}
          {requests.length > 0 && (
            <DiskRequestTable
              requests={requests}
              onRemoveRequest={removeRequest}
              result={result}
            />
          )}

          {/* Results */}
          {result && (
            <>
              <DiskResultStats result={result} algorithm={algorithm} initialPosition={initialPosition} />
              <DiskVisualization
                requests={requests}
                result={result}
                initialPosition={initialPosition}
                isAnimating={isAnimating}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default DiskScheduling;
