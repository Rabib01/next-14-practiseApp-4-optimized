import { getCatFacts } from "@/apis/apis";
import { Suspense } from "react";
import CatFacts from "../components/catFacts";

export default async function HybridPage() {
  const catFacts = await getCatFacts();

  return (
    <div>
      <h1>Hybrid - Dynaimc as part of page is dynamic</h1>
      <div className="mt-4">{catFacts.fact}</div>

      <div className="mt-10">
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <CatFacts />
        </Suspense>
      </div>
    </div>
  );
}

{
  /**
   * no type dynamiuc 
   * so 
  const catFacts = await getCatFacts(); -> is coming from the cached data ! 
   * nicher suspense - calls catFacts again - but this one uses dynamic ! also gives deleay 
   * not possibble to be done on build time ! 
   * fetchApi is not cached - one is statically rendered - one is serverside rendered and cannot be acahced ! 
   * build time e korbe na run time e korbe - they think in the page level ! 
   * 
   * so, 
   * not statically rendered 
   * entire page is server side rendered ! 
   * server component the entire page is, but they are generated at run time ! 
   * when user requests 
   * cached na korte parle - pura page dynamic hoye jaito !  
   * /hybrid is epsilon
   */
}
