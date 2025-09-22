export default function ParallelLayout({
  children,
  tasks,
  members,
}: {
  children: React.ReactNode;
  tasks: React.ReactNode;
  members: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
      }}
    >
      <div style={{ border: "1px solid #ddd", padding: "15px" }}>
        {children}
      </div>
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1, border: "1px solid #ddd", padding: "15px" }}>
          {tasks}
        </div>
        <div style={{ flex: 1, border: "1px solid #ddd", padding: "15px" }}>
          {members}
        </div>
      </div>
    </div>
  );
}
