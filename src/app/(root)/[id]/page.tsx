interface Props {
  params: Promise<{ id: string }>; // 👈 params is a Promise now
}

// Dynamic metadata
export async function generateMetadata({ params }: Props) {
  const { id } = await params; // 👈 await before use

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  if (!res.ok) {
    return {
      title: "Post not found",
      description: "No post data available",
    };
  }

  const post = await res.json();

  return {
    title: post.title,
    description: post.body.slice(0, 50) + "...",
  };
}

// Dynamic page
export default async function DynamicPage({ params }: Props) {
  const { id } = await params; // 👈 await here too

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await res.json();

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}
