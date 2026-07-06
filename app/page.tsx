"use client";

import { useState, useMemo } from "react";
import { allCards, type CardItem } from "@/lib/data";
import Card from "@/lib/components/Card";
import FilterBar from "@/lib/components/FilterBar";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("date");

  const categories = useMemo(() => {
    const cats = new Set(allCards.map((c) => c.category));
    return Array.from(cats).sort();
  }, []);

  const filtered = useMemo(() => {
    let list = allCards;
    if (category) {
      list = list.filter((c) => c.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.headline.toLowerCase().includes(q) ||
          c.body.toLowerCase().includes(q) ||
          c.status.toLowerCase().includes(q)
      );
    }
    return [...list].sort((a, b) => {
      if (sortBy === "name") return a.headline.localeCompare(b.headline);
      if (sortBy === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return 0;
    });
  }, [search, category, sortBy]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 dark:text-slate-100">
            The Last Dance – 2026 World Cup
          </h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            Tracking the final curtain for football’s golden generation
          </p>
        </header>

        {/* Filter & Search */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          categories={categories}
          activeCategory={category}
          onCategoryChange={setCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Card Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500 dark:text-slate-400">
            No cards match your filter. Try a different search or category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((card) => (
              <Card key={card.id} card={card} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
// works
// recheck this
