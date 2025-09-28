import Airtable from "airtable";

export const base = new Airtable({
  apiKey: process.env.AIRTABLE_APIKEY as string,
}).base(process.env.AIRTABLE_BASE as string);
