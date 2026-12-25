import { HomePage } from "@/containers/HomePage";
import { getVarieties } from "@/lib/server/varieties";
import { getFaq } from "@/lib/content";

export const revalidate = 60;

export default async function Page() {
  const [varieties, faq] = await Promise.all([getVarieties(), getFaq()]);
  return <HomePage varieties={varieties} faq={faq} />;
}
