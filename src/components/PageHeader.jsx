export default function PageHeader({ title, subtitle }) {
  return (
    <section className="overflow-hidden px-4 py-16 text-center sm:px-6 sm:py-20">
      <div className="rise">
        <h1 className="display mx-auto max-w-4xl text-4xl font-light leading-tight sm:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-6 max-w-xl text-base text-neutral-400 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
