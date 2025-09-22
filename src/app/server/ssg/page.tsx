// default behavior → cached at build time
// SSG (Static Site Generation)
export default async function SSGPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const post = await res.json();

  return <h1>SSG: {post.title}</h1>;
}

// No cache → SSR
// await fetch(url, { cache: "no-store" });

// Force cache → SSG
// await fetch(url, { cache: "force-cache" });
