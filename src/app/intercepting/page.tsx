import Link from "next/link";

export default function InterceptingPage() {
  return (
    <main className="p-6">
      <h1>Intercepting Base Page</h1>
      <p>Click below to open login as a modal (intercepted).</p>
      <Link href="/intercepting" className="text-blue-500 underline">
        Open Login
      </Link>
    </main>
  );
}
