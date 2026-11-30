import { getCatFacts } from "@/apis/apis";
import Button from "../components/Button";

export default async function StaticPage() {
  const catFacts = await getCatFacts();

  return (
    <div>
      <h1>Static - Prerendered as Static Content</h1>
      <div className="mt-4">{catFacts.fact}</div>

      <div className="mt-8">
        <Button>Click here</Button>
      </div>
    </div>
  );
}

{
  /**
   * static page
   * prerendered as static content
   * running at server side code -- there are no client side code for this page
   * npm start and browse - cached html for this page is serverd
   * one type of rendering
   *
   * button component is a client component !
   * if I created the button here instead of doing it like the one on line 13 - The entire thing I would need to create as a client component!
   *
   * Fetching would also have happened on client side - it would not have worked and we would have needed to use an effect for the fetching
   * so data fetching is in the server side
   * and button is only a client component - THis is a trick !
   * never make an entrie component as a client component !
   *
   */
}
