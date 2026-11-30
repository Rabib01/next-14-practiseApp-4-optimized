import { getCatFacts } from "@/apis/apis";

export default async function StaticPage() {
  const catFacts = await getCatFacts("dynamic");

  return (
    <div>
      <h1>Dynamic - Server-rendered on demand</h1>
      <div className="mt-4">{catFacts.fact}</div>
    </div>
  );
}

{
  /**
   * agertar sathe kono difference nai
   * why dynaic ?
   * npm run dev - dynamic page is rendered as a dynamic page
   * server rendered on demand - server side e on demand render hobe !
   *
   * steps -
   * placeholder
   * sees dynamic
   * runs page
   * calls api
   * generates html
   *
   * would generate multiple times for different users
   * dynamic hocche
   * fetchOptions er moddhe cache:no-store dicche !
   *
   * ekbar dynamic call korle pura page dynamic hoye jaebe
   *
   */
}
