// translate.js
import { v2 as Translate } from "@google-cloud/translate";

const translate = new Translate.Translate({ key: process.env.GOOGLE_API_KEY });

export async function siToTa(text) {
  const [translation] = await translate.translate(text, { from: "si", to: "ta" });
  return translation;
}
