import { SearchParams, SearchResponse } from "algoliasearch";
import { client } from "lib/algolia";

export class Product {
  static index: string = "products";

  static async getProducts(
    query: string,
    limit: number,
    offset: number,
    stock?: string
  ) {
    const algoliaOffset = Math.floor(offset / limit);

    const searchParams: SearchParams = {
      query,
      hitsPerPage: limit,
      page: algoliaOffset,
    };
    if (stock === "true" || stock === "false") {
      searchParams.filters = `stock:"${stock}"`;
    } else {
      searchParams.filters = `stock:"true"`;
    }

    /*console.log("Algolia searchParams:", {
      query,
      hitsPerPage: limit,
      page: algoliaOffset,
      filters: stock !== undefined ? `stock:"${stock}"` : 'stock:"true"',
    });

    console.log("Algolia searchParams FINAL:", searchParams);*/

    const response = await client.searchSingleIndex({
      indexName: this.index,
      searchParams,
    });

    return response;
  }

  static async getAllIds() {
    const response = await client.searchSingleIndex({
      indexName: this.index,
    });
    return response;
  }

  static async getOneProduct(productId: string) {
    try {
      const response = await client.getObject({
        indexName: this.index,
        objectID: productId,
      });
      return response;
    } catch (err) {
      throw err;
    }
  }
}
