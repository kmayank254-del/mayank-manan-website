export function PageIntro({ kicker, title, children }: { kicker?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="container-site pt-20 pb-12 md:pt-28 md:pb-16">
      {kicker && <p className="text-gold-soft">{kicker}</p>}
      <h1 className="h-page mt-4 max-w-4xl">{title}</h1>
      {children && <div className="lede mt-6">{children}</div>}
    </section>
  );
}
