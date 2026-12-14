/** Sektionsrubrik. (name/tone finns kvar i API:t men visas inte.) */
export function ChapterHead({
  title,
  id,
  className = "",
}: {
  n?: number | string;
  name: string;
  es?: string;
  sv?: string;
  title: React.ReactNode;
  tone?: "ljus" | "mork";
  id?: string;
  className?: string;
}) {
  return (
    <header className={className}>
      <h2 id={id} className="reveal display-l max-w-[18ch]">
        {title}
      </h2>
    </header>
  );
}
