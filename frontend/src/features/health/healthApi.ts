export interface ApiHealth {
  api: string
  database: string
}

export async function getApiHealth(): Promise<ApiHealth> {
  const response = await fetch('/api/health')
  if (!response.ok) {
    throw new Error(`API returned ${response.status}`)
  }

  return response.json() as Promise<ApiHealth>
}
