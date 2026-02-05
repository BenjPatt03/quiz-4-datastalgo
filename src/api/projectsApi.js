import { mockProjects } from '../mock/projects';

// Simulated API layer: structured like real requests, but local data.
// Expected endpoint: GET /api/v1/projects
export async function getProjects() {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));

  // In a real app, you would use fetch/axios here.
  // Return a deep-ish clone to prevent accidental mutations.
  return JSON.parse(JSON.stringify(mockProjects));
}
