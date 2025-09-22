// ISR (Incremental Static Regeneration)
export default async function ISRPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    next: { revalidate: 10 }, // regenerate every 10s // rebuild after 10s
  });
  const post = await res.json();

  return <h1>ISR (10s): {post.title}</h1>;
}
