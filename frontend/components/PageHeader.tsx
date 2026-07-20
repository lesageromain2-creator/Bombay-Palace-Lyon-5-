import Image from "next/image";

export default function PageHeader({
  kicker,
  title,
  subtitle,
  image,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-dark text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt="" fill priority className="object-cover opacity-30" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/85 to-dark/60" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        {kicker && (
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.3em] mb-3">{kicker}</p>
        )}
        <h1 className="font-heading text-h1 md:text-hero leading-tight mb-4">{title}</h1>
        <div className="h-0.5 w-24 gold-rule mx-auto mb-5 rounded-full" />
        {subtitle && <p className="text-white/80 max-w-2xl mx-auto text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
