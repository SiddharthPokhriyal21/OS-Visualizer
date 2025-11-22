
export interface DiskRequest {
  id: string;
  position: number;
  color: string;
}

export interface DiskSchedulingResult {
  sequence: DiskRequest[];
  totalSeekTime: number;
  averageSeekTime: number;
  seekSequence: number[];
}

export type DiskSchedulingAlgorithmType = 'fcfs' | 'sstf' | 'scan' | 'cscan' | 'look' | 'clook';

// FCFS (First Come First Served) Disk Scheduling Algorithm
export const runFCFS = (requests: DiskRequest[], initialPosition: number): DiskSchedulingResult => {
  const result: DiskSchedulingResult = {
    sequence: [],
    totalSeekTime: 0,
    averageSeekTime: 0,
    seekSequence: [initialPosition]
  };

  if (requests.length === 0) {
    return result;
  }

  let currentPosition = initialPosition;
  let totalSeekTime = 0;
  const seekSequence = [initialPosition];

  // Simply process requests in the order they arrive
  for (const request of requests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;

    result.sequence.push(request);
    seekSequence.push(request.position);

    currentPosition = request.position;
  }

  result.totalSeekTime = totalSeekTime;
  result.averageSeekTime = totalSeekTime / requests.length;
  result.seekSequence = seekSequence;

  return result;
};

// SSTF (Shortest Seek Time First) Disk Scheduling Algorithm
export const runSSTF = (requests: DiskRequest[], initialPosition: number): DiskSchedulingResult => {
  const result: DiskSchedulingResult = {
    sequence: [],
    totalSeekTime: 0,
    averageSeekTime: 0,
    seekSequence: [initialPosition]
  };

  if (requests.length === 0) {
    return result;
  }

  const remainingRequests = [...requests];
  let currentPosition = initialPosition;
  let totalSeekTime = 0;
  const seekSequence = [initialPosition];

  while (remainingRequests.length > 0) {
    let shortestIndex = 0;
    let shortestSeekTime = Math.abs(remainingRequests[0].position - currentPosition);

    for (let i = 1; i < remainingRequests.length; i++) {
      const seekTime = Math.abs(remainingRequests[i].position - currentPosition);
      if (seekTime < shortestSeekTime) {
        shortestSeekTime = seekTime;
        shortestIndex = i;
      }
    }

    const selectedRequest = remainingRequests[shortestIndex];
    totalSeekTime += shortestSeekTime;

    result.sequence.push(selectedRequest);
    seekSequence.push(selectedRequest.position);

    currentPosition = selectedRequest.position;
    remainingRequests.splice(shortestIndex, 1);
  }

  result.totalSeekTime = totalSeekTime;
  result.averageSeekTime = totalSeekTime / requests.length;
  result.seekSequence = seekSequence;

  return result;
};

// SCAN (Elevator) Algorithm
export const runSCAN = (requests: DiskRequest[], initialPosition: number): DiskSchedulingResult => {
  const result: DiskSchedulingResult = {
    sequence: [],
    totalSeekTime: 0,
    averageSeekTime: 0,
    seekSequence: [initialPosition]
  };

  if (requests.length === 0) {
    return result;
  }

  const sortedRequests = [...requests].sort((a, b) => a.position - b.position);
  let currentPosition = initialPosition;
  let totalSeekTime = 0;
  const seekSequence = [initialPosition];

  // Find requests to the right and left of current position
  const rightRequests = sortedRequests.filter(req => req.position >= currentPosition);
  const leftRequests = sortedRequests.filter(req => req.position < currentPosition).reverse();

  // Process right requests first (going up)
  for (const request of rightRequests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;
    result.sequence.push(request);
    seekSequence.push(request.position);
    currentPosition = request.position;
  }

  // Go to end of disk if we processed any right requests
  if (rightRequests.length > 0 && currentPosition < 199) {
    const seekToEnd = 199 - currentPosition;
    totalSeekTime += seekToEnd;
    seekSequence.push(199);
    currentPosition = 199;
  }

  // Process left requests (going down)
  for (const request of leftRequests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;
    result.sequence.push(request);
    seekSequence.push(request.position);
    currentPosition = request.position;
  }

  result.totalSeekTime = totalSeekTime;
  result.averageSeekTime = totalSeekTime / requests.length;
  result.seekSequence = seekSequence;

  return result;
};

// C-SCAN (Circular SCAN) Algorithm
export const runCSCAN = (requests: DiskRequest[], initialPosition: number): DiskSchedulingResult => {
  const result: DiskSchedulingResult = {
    sequence: [],
    totalSeekTime: 0,
    averageSeekTime: 0,
    seekSequence: [initialPosition]
  };

  if (requests.length === 0) {
    return result;
  }

  const sortedRequests = [...requests].sort((a, b) => a.position - b.position);
  let currentPosition = initialPosition;
  let totalSeekTime = 0;
  const seekSequence = [initialPosition];

  const rightRequests = sortedRequests.filter(req => req.position >= currentPosition);
  const leftRequests = sortedRequests.filter(req => req.position < currentPosition);

  // Process right requests first
  for (const request of rightRequests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;
    result.sequence.push(request);
    seekSequence.push(request.position);
    currentPosition = request.position;
  }

  // If there are left requests, go to end, then beginning, then process left requests
  if (leftRequests.length > 0) {
    // Go to end
    if (currentPosition < 199) {
      const seekToEnd = 199 - currentPosition;
      totalSeekTime += seekToEnd;
      seekSequence.push(199);
      currentPosition = 199;
    }

    // Go to beginning
    const seekToStart = currentPosition - 0;
    totalSeekTime += seekToStart;
    seekSequence.push(0);
    currentPosition = 0;

    // Process left requests
    for (const request of leftRequests) {
      const seekDistance = Math.abs(currentPosition - request.position);
      totalSeekTime += seekDistance;
      result.sequence.push(request);
      seekSequence.push(request.position);
      currentPosition = request.position;
    }
  }

  result.totalSeekTime = totalSeekTime;
  result.averageSeekTime = totalSeekTime / requests.length;
  result.seekSequence = seekSequence;

  return result;
};

// LOOK Algorithm
export const runLOOK = (requests: DiskRequest[], initialPosition: number): DiskSchedulingResult => {
  const result: DiskSchedulingResult = {
    sequence: [],
    totalSeekTime: 0,
    averageSeekTime: 0,
    seekSequence: [initialPosition]
  };

  if (requests.length === 0) {
    return result;
  }

  const sortedRequests = [...requests].sort((a, b) => a.position - b.position);
  let currentPosition = initialPosition;
  let totalSeekTime = 0;
  const seekSequence = [initialPosition];

  const rightRequests = sortedRequests.filter(req => req.position >= currentPosition);
  const leftRequests = sortedRequests.filter(req => req.position < currentPosition).reverse();

  // Process right requests first
  for (const request of rightRequests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;
    result.sequence.push(request);
    seekSequence.push(request.position);
    currentPosition = request.position;
  }

  // Process left requests (no need to go to end of disk)
  for (const request of leftRequests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;
    result.sequence.push(request);
    seekSequence.push(request.position);
    currentPosition = request.position;
  }

  result.totalSeekTime = totalSeekTime;
  result.averageSeekTime = totalSeekTime / requests.length;
  result.seekSequence = seekSequence;

  return result;
};

// C-LOOK (Circular LOOK) Algorithm
export const runCLOOK = (requests: DiskRequest[], initialPosition: number): DiskSchedulingResult => {
  const result: DiskSchedulingResult = {
    sequence: [],
    totalSeekTime: 0,
    averageSeekTime: 0,
    seekSequence: [initialPosition]
  };

  if (requests.length === 0) {
    return result;
  }

  const sortedRequests = [...requests].sort((a, b) => a.position - b.position);
  let currentPosition = initialPosition;
  let totalSeekTime = 0;
  const seekSequence = [initialPosition];

  const rightRequests = sortedRequests.filter(req => req.position >= currentPosition);
  const leftRequests = sortedRequests.filter(req => req.position < currentPosition);

  // Process right requests first
  for (const request of rightRequests) {
    const seekDistance = Math.abs(currentPosition - request.position);
    totalSeekTime += seekDistance;
    result.sequence.push(request);
    seekSequence.push(request.position);
    currentPosition = request.position;
  }

  // If there are left requests, jump to the leftmost and process them
  if (leftRequests.length > 0) {
    const firstLeftRequest = leftRequests[0];
    const seekDistance = Math.abs(currentPosition - firstLeftRequest.position);
    totalSeekTime += seekDistance;
    result.sequence.push(firstLeftRequest);
    seekSequence.push(firstLeftRequest.position);
    currentPosition = firstLeftRequest.position;

    // Process remaining left requests
    for (let i = 1; i < leftRequests.length; i++) {
      const request = leftRequests[i];
      const seekDistance = Math.abs(currentPosition - request.position);
      totalSeekTime += seekDistance;
      result.sequence.push(request);
      seekSequence.push(request.position);
      currentPosition = request.position;
    }
  }

  result.totalSeekTime = totalSeekTime;
  result.averageSeekTime = totalSeekTime / requests.length;
  result.seekSequence = seekSequence;

  return result;
};

// Function to execute the selected algorithm
export const runDiskSchedulingAlgorithm = (
  requests: DiskRequest[],
  initialPosition: number,
  algorithmType: DiskSchedulingAlgorithmType
): DiskSchedulingResult => {
  switch (algorithmType) {
    case 'fcfs':
      return runFCFS(requests, initialPosition);
    case 'sstf':
      return runSSTF(requests, initialPosition);
    case 'scan':
      return runSCAN(requests, initialPosition);
    case 'cscan':
      return runCSCAN(requests, initialPosition);
    case 'look':
      return runLOOK(requests, initialPosition);
    case 'clook':
      return runCLOOK(requests, initialPosition);
    default:
      return runFCFS(requests, initialPosition);
  }
};
