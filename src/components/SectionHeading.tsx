import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
}

export default function SectionHeading({
  kicker,
  title,
  description,
  actionLabel,
  actionTo,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E4DFD4]">
      <div className="max-w-2xl">
        {kicker && (
          <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#8A6421] mb-2">
            {kicker}
          </p>
        )}
        <h2 className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] font-medium leading-[1.15] text-[#10233F]">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#34445B]">{description}</p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#10233F] hover:text-[#8A6421] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6421]"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
