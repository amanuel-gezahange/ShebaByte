export default function Section({ id, eyebrow, title, text, children, alt, center }: {
  id?: string; eyebrow?: string; title: string; text?: string; children: React.ReactNode;
  /** Sits on the slightly lighter band, to separate it from its neighbours. */
  alt?: boolean; center?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-16 py-20 sm:py-28 ${alt ? "border-y border-white/10 bg-surface" : ""}`}>
      <div className="mx-auto max-w-6xl px-5">
        <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="text-3xl font-bold tracking-tight text-fg md:text-[2.6rem] md:leading-[1.1]">{title}</h2>
          {text && <p className="mt-4 text-lg leading-relaxed">{text}</p>}
        </div>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
