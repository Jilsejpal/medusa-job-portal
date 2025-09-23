import { getMeiliClient } from './client'

export const postMeiliSearch = async ({
  indexName,
  document,
}: {
  indexName: string
  document: Record<string, any>
}) => {
  const client = getMeiliClient()
  if (!client) {
    console.log(
      `⚠️ MeiliSearch not configured, skipping sync for ${indexName} with id:${document.id}`,
    )
    return
  }

  console.log(`🔥 syncing ${indexName} with id:${document.id}...`)
  await client.index(indexName).addDocuments([document])
  console.log(`🔥 successfully synced ${indexName} with id:${document.id}...`)
}

export const deleteMeiliSearch = async ({
  indexName,
  documentId,
}: {
  indexName: string
  documentId: string | number
}) => {
  const client = getMeiliClient()
  if (!client) {
    console.log(
      `⚠️ MeiliSearch not configured, skipping delete for ${indexName} with id:${documentId}`,
    )
    return
  }

  console.log(`🔥 deleting ${indexName} with id:${documentId}...`)
  await client.index(indexName).deleteDocument(documentId)
  console.log(`🔥 successfully deleted ${indexName} with id:${documentId}...`)
}
