import type { NextApiRequest, NextApiResponse } from "next";
import { client, indexName } from "lib/algolia";
import { base } from "lib/airtable";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const records = await base("products").select({ pageSize: 100 }).all(); //registros airtable
    //map a algolia
    const objects = records.map((r) => ({
      objectID: r.id,
      ...r.fields,
    }));
    //subir registro a algolia
    for (const obj of objects) {
      const { taskID } = await client.saveObject({
        indexName,
        body: obj,
      });
      await client.waitForTask({ indexName, taskID });
    }
    res.status(200).json({ uploaded: objects.length });
  } catch (err: any) {
    console.error("Sync error:", err);
    res.status(500).json({ error: err.message });
  }
}
