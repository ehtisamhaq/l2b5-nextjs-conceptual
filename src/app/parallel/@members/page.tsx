import Link from "next/link";

export default function MembersPage() {
  return (
    <div>
      <h2>Project Members</h2>
      <ul>
        <li>Alice (Designer)</li>
        <li>Bob (Developer)</li>
      </ul>

      <Link href="/login" className="text-blue-500 underline">
        Open Login
      </Link>
    </div>
  );
}
