import { algoliasearch } from "algoliasearch";

export const client = algoliasearch(
  process.env.ALGOLIA_ID as string,
  process.env.ALGOLIA_APIKEY as string
);
export const indexName = "products";

// helper para obtener el índice con métodos listos
export const productsIndex = {
  search: (query: string, params = {}) =>
    client.searchSingleIndex({
      indexName,
      searchParams: { query, ...params },
    }),
  getObject: (objectID: string) => client.getObject({ indexName, objectID }),
};
