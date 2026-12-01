import { Suspense } from "react";
import PostList from "./PostList";

export default function PostsPage() {
  return (
    <div>
      <h1>Vanilla RSC</h1>
      <Suspense fallback={<div className="loading">Loading posts...</div>}>
        <PostList />
      </Suspense>
    </div>
  );
}

{
  /**
   * server componetns and server side components is not the same thing
   * oe is at the page level and one is at the component level
   * both are being rendered in the servers
   *
   * there are differences
   * ssr - page - the entire page is rendered in the server
   * one compoent can be rendered in the client or on the server
   * one page - same
   *
   * ssr - entire page
   * first time rsc page is rendered all components are server side components
   * but the buttons are client components - react tree is rendered - tree has a lot of ndes - some are server soe are clients
   * react tree - entirely is rendered
   * react first tuns on the server and then they come to the browser - nce they reasch the browser it does not go bacj ti the servers
   * server er kache req - server renders the first server nodes - no client components inside this node
   * component level e chinta kore - it works as though the server itself is a browser - simulated version - calls React.render and acts there
   * purely server side and generates the html - gives respose to next in the form of streaming
   * woks as buffers - generates the html and css from the server side and then sends these to the browser in the form of streaming !
   *
   * HTML CSS JS in browser reached - it takes some time to become active - all js is downloaded and then the page
   * becomes responsive and you can clic kon the buttons
   * renders in theserver first and then it is rendered in the client
   * js rendered in the browser a second time - for
   *
   * rendered in the server
   *
   *
   */
}

{
  /**
   * This page.jsx - one that I am in now -
   * all are ssr - also has asuspense boundary
   * static component er moddhe jodi kono page is fetched dynamically then that page is not static renddered anymore
   * npm run build dile buja jabe k kon chetar baal
   * posts map kore each post card pacchi - each postCard is itself a client component
   * posts.map is rsc and postCard is rcc -
   * not only the button is a client component here -
   */
  {
    /**
     * 
page.jsx (RSC) 🟢
│
├── <Suspense> (RSC)
│   │
│   └── <Posts /> (RSC)
│       │
│       └── posts.map()
│           │
│           ├── <PostCard /> (RCC) 🔵
│           │   ├── Post Title
│           │   ├── Post Description
│           │   └── <LikeButton /> (RCC)
│           │
│           ├── <PostCard /> (RCC) 🔵
│           │   ├── Post Title
│           │   ├── Post Description
│           │   └── <LikeButton /> (RCC)
│           │
│           └── <PostCard /> (RCC) 🔵
│               ├── Post Title
│               ├── Post Description
│               └── <LikeButton /> (RCC)
│
└── <Footer /> (RSC) 🟢
     */
  }
  /**
   * data fetched in the server and passed
   * when it loops - will get a client component - will place a placeholder here -
   * pach ta client componet er jonno pachta faka box rekhe diye jabe
   * projonyo js for eachPostCard will come to the browser - this js is rendered in the browser
   * hydration
   * then each postCard is rendered in the client
   * but
   *
   *
   *
   */
}

{
  /**
   * eachPostCard has children
   * one is a wrapped inside of a suspense boudnary - that is called postUSer
   * one is postWithMatkDown that is not wrapped in a susspense boundary !
   * client er vitore ekta server component o thakte pare
   * postuser and postwith markdown doe not have useClient
   * there can be a server components insode of client components but they cannot be imported !
   * postCard - in the form of children -
   *
   * in another scnario 0 they are not as children
   * they are imported - these two server components and put on the component that is a useClient
   * CLIENT COMPONENT ER VITROE SERVER COMPONENT IMPORT KORTE Parbena !
   * jodi kori -
   * ei kaaj korar jonno abar server er kache jete hobe which is not possible !
   *   client theke server e jaoa jabe na
   * render e first server and second client - it cannot make the round trips !
   * can be as children
   * children component is a children prop
   *
   * so placeholder placed at postCard in the server - as it is a client -
   * but inside its children the suspense and markdoen is server and so it is rendered there !
   * client component er props kivabe render hobe eitar dharona nai
   * CLIENT COMPOENT ER PROPS KIVABE RENDER HOBE EITAR CLIENT COMPONENT ER DHARONA NAI - it jsut knows something is there
   *
   * Third scenaio
   * Just LIKE SERVER in CLIENT children props -
   * SERVER comps can also be passed as their own props inside of the client componetns
   * but cannot be imported !
   *
   * fourth -
   * server component e client import - somvob - placeholder
   *
   */
}

{
  /**
   * client comp - server nite chaile children or props
   * we will not import
   * browser will never have a server comp
   *
   */
}
