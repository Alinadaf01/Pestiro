import { HomePage } from "@/containers/HomePage";
import { getVarieties } from "@/lib/server/varieties";

export const revalidate = 60;

export default async function Page() {
  const varieties = await getVarieties();
  return <HomePage varieties={varieties} />;
}
