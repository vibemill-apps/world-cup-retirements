import type { CardItem } from "@/lib/data";

interface CardProps {
  card: CardItem;
}

export default function Card({ card }: CardProps) {
  return (
    <article className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden flex flex-col border border-slate-200 dark:border-slate-700">
      {/* Image placeholder */}
      <div
        className="h-24 sm:h-28 flex items-center justify-center text-white text-2xl font-bold tracking-widest"
        style={{ backgroundColor: card.imageColor }}
      >
        {card.initials}
      </div>
      <div className="p-4 flex flex-col flex-1">
        {/* Status badge */}
        <span className="inline-block self-start px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 mb-2">
          {card.status}
        </span>
        {/* Headline */}
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100 leading-snug mb-1">
          {card.headline}
        </h2>
        {/* Body */}
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-3 flex-1">
          {card.body}
        </p>
        {/* Date and source */}
        <div className="flex justify-between items-center text-xs text-slate-400 dark:text-slate-500 mt-auto border-t border-slate-100 dark:border-slate-700 pt-2">
          <time dateTime={card.date}>{card.date}</time>
          <a
            href={card.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            {card.source}
          </a>
        </div>
      </div>
    </article>
  );
}
