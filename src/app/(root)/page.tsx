import React, { lazy, Suspense } from "react";
// import CSR from "./components/csr";
// import SSR from "./components/ssr";
import dynamic from "next/dynamic";
import Link from "next/link";
// const HeavyComponent = lazy(() => import("./components/csr"));
// const HeavyComponent = dynamic(() => import("./components/csr"), {
//   ssr: true,
// });

export const metadata = {
  title: "Static Metadata",
  description: "This page uses static metadata export",
};

const RootPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { slug } = await params;
  const query = await searchParams;
  //   http://localhost:3000/?slug=none
  //   console.log({ params, searchParams });
  console.log({ slug, query });
  //   only query will work

  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    // next: { revalidate: 10 }, // ISR cache
  });
  if (!res.ok) throw new Error("Failed to fetch");
  const post = await res.json();

  console.log({ post });

  return (
    <div>
      RootPage
      <section>
        SSR{" "}
        <div>
          <h1>{post.title}</h1>
          <p>{post.body}</p>
        </div>
      </section>
      {/* <SSR /> */}
      {/* <Suspense fallback={<Loading />}>
        <SSR />
      </Suspense> */}
      {/* <CSR /> */}
      {/* <Suspense fallback={<Loading />}>
        <HeavyComponent />
      </Suspense> */}
    </div>
  );
};

export default RootPage;
