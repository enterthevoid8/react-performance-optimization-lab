let requestCount = 0;

export function getRequestCount() {
  return requestCount;
}

export function resetRequestCount() {
  requestCount = 0;
}

export async function fetchDashboard() {
  requestCount += 1;
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    revenue: 125_000 + requestCount * 10,
    customers: 1842,
    generatedAt: new Date().toLocaleTimeString(),
    requestNumber: requestCount,
  };
}
