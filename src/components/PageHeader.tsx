interface PageHeaderProps {
  kicker: string;
  title: string;
  description?: string;
  meta?: string;
}

export default function PageHeader({ kicker, title, description, meta }: PageHeaderProps) {
  return (
    <section className="border-b border-[#E4DFD4] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421]">
          {kicker}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.35rem,4.4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#10233F] max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-[16px] sm:text-[17px] leading-[1.68] text-[#34445B]">
            {description}
          </p>
        )}
        {meta && (
          <p className="mt-6 pt-5 border-t border-[#ECE7DC] text-[13px] text-[#5F6E82]">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
