export const dynamic = "force-dynamic"; // ensure SSR every request

// SSR (Server-Side Rendering)

export default async function SSRPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    cache: "no-store", // no caching
  });
  const post = await res.json();

  return <h1>SSR: {post.title}</h1>;
}

/*
import { Suspense } from "react";

async function Post() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    cache: "no-store",
  });
  const post = await res.json();
  return <h2>{post.title}</h2>;
}

async function User() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1", {
    cache: "no-store",
  });
  const user = await res.json();
  return <h2>{user.name}</h2>;
}

export default function ParallelPage() {
  return (
    <div>
      <Suspense fallback={<p>Loading Post...</p>}>
        <Post />
      </Suspense>
      <Suspense fallback={<p>Loading User...</p>}>
        <User />
      </Suspense>
    </div>
  );
}
*/
