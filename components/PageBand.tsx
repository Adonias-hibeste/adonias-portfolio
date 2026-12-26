/** The band at the top of a page, under the header: the page's title and its first facts. */
export function PageBand({ children }: { children: React.ReactNode }) {
  return (
    <div className="band">
      <div className="page py-12 md:py-18">{children}</div>
    </div>
  );
}
