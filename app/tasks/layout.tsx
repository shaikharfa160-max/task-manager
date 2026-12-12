export default function TasksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto">
        {children}
      </div>
    </section>
  );
}