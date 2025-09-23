import { MeiliSearch } from 'meilisearch'

// Check if MeiliSearch environment variables are available
const isMeiliSearchConfigured = process.env.MEILISEARCH_HOST && process.env.MEILISEARCH_API_KEY

// Only create the client if environment variables are available
export const meiliClient = isMeiliSearchConfigured
  ? new MeiliSearch({
      host: process.env.MEILISEARCH_HOST!,
      apiKey: process.env.MEILISEARCH_API_KEY!,
    })
  : null

// Helper function to get the client safely
export const getMeiliClient = () => {
  if (!isMeiliSearchConfigured) {
    console.warn(
      'MeiliSearch is not configured. Please set MEILISEARCH_HOST and MEILISEARCH_API_KEY environment variables.',
    )
    return null
  }
  return meiliClient
}
