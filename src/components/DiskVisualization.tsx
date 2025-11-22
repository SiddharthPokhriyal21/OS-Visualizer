
import React from "react";
import { DiskRequest, DiskSchedulingResult } from "@/utils/diskSchedulingAlgorithms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DiskVisualizationProps {
  requests: DiskRequest[];
  result: DiskSchedulingResult;
  initialPosition: number;
  isAnimating?: boolean;
}

const DiskVisualization: React.FC<DiskVisualizationProps> = ({
  requests,
  result,
  initialPosition,
  isAnimating = false
}) => {
  const diskHeight = 400;
  const diskWidth = 800;
  const trackHeight = diskHeight / 200; // 200 tracks (0-199)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Disk Head Movement Visualization</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Disk Track Visualization */}
          <div className="relative bg-gray-100 rounded-lg p-4" style={{ height: diskHeight + 100 }}>
            <div className="absolute left-4 top-4 text-sm font-medium">Track 199</div>
            <div className="absolute left-4 bottom-4 text-sm font-medium">Track 0</div>

            {/* Disk tracks background */}
            <div
              className="relative mx-8 bg-white border-2 border-gray-300 rounded"
              style={{ height: diskHeight, width: diskWidth }}
            >
              {/* Track lines */}
              {Array.from({ length: 20 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-full border-t border-gray-200"
                  style={{ top: `${(i * diskHeight) / 20}px` }}
                />
              ))}

              {/* Initial position marker */}
              <div
                className="absolute w-4 h-4 bg-blue-600 rounded-full transform -translate-x-2 -translate-y-2 border-2 border-white shadow-lg"
                style={{
                  top: `${diskHeight - (initialPosition * diskHeight) / 199}px`,
                  left: "20px"
                }}
                title={`Initial Position: ${initialPosition}`}
              />

              {/* Request positions */}
              {requests.map((request, index) => (
                <div
                  key={request.id}
                  className="absolute w-3 h-3 rounded-full transform -translate-x-1.5 -translate-y-1.5 border border-white shadow"
                  style={{
                    backgroundColor: request.color,
                    top: `${diskHeight - (request.position * diskHeight) / 199}px`,
                    left: `${60 + index * 30}px`
                  }}
                  title={`${request.id}: Track ${request.position}`}
                />
              ))}

              {/* Movement path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <polyline
                  points={result.seekSequence
                    .map((pos, index) => `${30 + index * 50},${diskHeight - (pos * diskHeight) / 199}`)
                    .join(" ")}
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className={isAnimating ? "animate-pulse" : ""}
                />

                {/* Movement direction arrows */}
                {result.seekSequence.slice(1).map((pos, index) => {
                  const prevPos = result.seekSequence[index];
                  const x = 30 + (index + 1) * 50;
                  const y = diskHeight - (pos * diskHeight) / 199;
                  const prevY = diskHeight - (prevPos * diskHeight) / 199;
                  const direction = y < prevY ? "up" : "down";

                  return (
                    <g key={index}>
                      <circle
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#DC2626"
                        className="animate-pulse"
                      />
                      {direction === "up" && (
                        <polygon
                          points={`${x},${y - 8} ${x - 4},${y - 4} ${x + 4},${y - 4}`}
                          fill="#DC2626"
                        />
                      )}
                      {direction === "down" && (
                        <polygon
                          points={`${x},${y + 8} ${x - 4},${y + 4} ${x + 4},${y + 4}`}
                          fill="#DC2626"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Seek Sequence */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="text-lg font-medium mb-3">Seek Sequence</h4>
            <div className="flex flex-wrap gap-2">
              {result.seekSequence.map((position, index) => (
                <div key={index} className="flex items-center">
                  <span
                    className={`px-3 py-1 rounded text-sm font-medium ${index === 0
                      ? "bg-blue-100 text-blue-800"
                      : "bg-red-100 text-red-800"
                      }`}
                  >
                    {position}
                  </span>
                  {index < result.seekSequence.length - 1 && (
                    <span className="mx-2 text-gray-400">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DiskVisualization;
