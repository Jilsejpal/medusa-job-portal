export const searchData = async ({
  search,
  searchIndex,
}: {
  search: string
  searchIndex: string
}) => {
  try {
    // Check if MeiliSearch is configured
    if (!process.env.MEILISEARCH_HOST || !process.env.MEILISEARCH_API_KEY) {
      console.warn(
        'MeiliSearch is not configured. Please set MEILISEARCH_HOST and MEILISEARCH_API_KEY environment variables.',
      )
      return {
        searchResult: { hits: [] },
        isError: false,
      }
    }

    const requestOptions = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${process.env.MEILISEARCH_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
    const searchResult = await fetch(
      `${process.env.MEILISEARCH_HOST}/indexes/${searchIndex}/search?q=${search}`,
      requestOptions,
    )
    const searchResultJson = await searchResult.json()
    return {
      searchResult: searchResultJson,
      isError: false,
    }
  } catch (error: any) {
    return {
      isError: true,
      message: error.message,
    }
  }
}
