// Not supported in Vercel for free plan
// For local testing or other platforms
import { NextRequest, NextResponse } from "next/server";

// In-memory storage for demo
let posts = [
  { id: 1, title: "First Post" },
  { id: 2, title: "Second Post" },
];

// GET → fetch all posts
export async function GET(req: NextRequest) {
  return NextResponse.json(posts);
}

// POST → create a new post
export async function POST(req: NextRequest) {
  const data = await req.json();
  const newPost = { id: posts.length + 1, ...data };
  posts.push(newPost);
  return NextResponse.json(newPost, { status: 201 });
}

// PATCH → update a post
export async function PATCH(req: NextRequest) {
  const data = await req.json();
  const index = posts.findIndex((p) => p.id === data.id);
  if (index === -1)
    return NextResponse.json({ error: "Post not found" }, { status: 404 });

  posts[index] = { ...posts[index], ...data };
  return NextResponse.json(posts[index]);
}

// DELETE → remove a post
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  posts = posts.filter((p) => p.id !== id);
  return NextResponse.json({ message: `Post ${id} deleted` });
}

// 🔹 How to Test
// 	1.	GET:
// curl http://localhost:3000/api/posts

// 	2.	POST:
// curl -X POST http://localhost:3000/api/posts \
//      -H "Content-Type: application/json" \
//      -d '{"title":"New Post"}'

// 	3.	PATCH:
// curl -X PATCH http://localhost:3000/api/posts \
//      -H "Content-Type: application/json" \
//      -d '{"id":1,"title":"Updated Title"}'

// 	4.	DELETE:
// curl -X DELETE "http://localhost:3000/api/posts?id=1"
// 🔹 Note
// 	•	This is a simplified example using in-memory storage. In a real application, you would interact with a database.
// 	•	Error handling and validation are minimal for brevity. Consider adding more robust checks in production code.
