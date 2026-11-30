import { getPosts } from "@/apis/apis";
import Link from "next/link";

export default async function Posts() {
  const posts = await getPosts();

  return (
    <div>
      <h1>All posts</h1>
      <div className="mt-4">
        <ul>
          {posts.map((post) => (
            <Link
              prefetch={false}
              className="block hover:border-0"
              href={`/isr/posts/${post.id}`}
              key={post.id}
            >
              {post.id}. {post.title}
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
}

{
  /**
   const posts = await getPosts();
   * no dynamic here - so build time e kora jabe 
   * 5ta post change hobe na then we can do it this way - afford this having been built on server side 
   * 
   * whenever a new post comes or we want to update the post list : 
   * updating - make the page dynamic - 
   * ei page ta build type e generation hobe na jodi getPosts("dynamic") thake ! 
   * everytime someone hits this page - page is dynamically built 
   *    
   * if this 5 posts are changed or upadted once every five months ! 
   * 1 maas - eki content dekhaite pari 
   * we can revalidate this here ! 
   * post every hour we want to revalidate this ! 
   * so we do this getPosts("revalidated")
   * 
   * Math.random() kore page getPosts() dynamically kortesi 
   * so 1-10 
   * after 10 seconds it will be revalidated ! 
   * statically generated and upadted using revlidcation - second strategy ! 
   * 
   * linke e click korle post eachPost pacchi using conventional methods ! 
   *  page is dynamically rendered because pf /isr/posts/[id] even though no caching parameters were stated ! 
   * statically korte chaile amaderke bole dite hobe ki ki id hoya possible ! 
   * then we can statically generate this and have it rendered as static
   * this is known as SSG - also called static site generation 
   * how ? 26:31 
   * - make sure SSGs are not revalidated ! 
   * prottekta html er jonno statically generate jora hocche ! 
   * THIS IS THE LAST RESOT Jodi amra ar kono strategy maintian na korte pari ! 
   */
}
