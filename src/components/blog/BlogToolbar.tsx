import { useState } from 'react';
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export type SortMode = 'recent' | 'popular' | 'oldest' | 'readtime';

export interface BlogFilterState {
  query: string;
  category: string | null;
  region: string | null;
  sector: string | null;
  sort: SortMode;
}

interface BlogToolbarProps {
  state: BlogFilterState;
  onChange: (next: BlogFilterState) => void;
  categories: string[];
  regions: string[];
  sectors: string[];
  totalCount: number;
  filteredCount: number;
  isFr: boolean;
}

const sortLabels = (isFr: boolean): Record<SortMode, string> => ({
  recent: isFr ? 'Plus récent' : 'Most recent',
  popular: isFr ? 'Plus lu' : 'Most popular',
  oldest: isFr ? 'Plus ancien' : 'Oldest',
  readtime: isFr ? 'Lecture courte' : 'Quick reads',
});

const FilterGroup = ({
  label,
  value,
  options,
  onSelect,
  allLabel,
}: {
  label: string;
  value: string | null;
  options: string[];
  onSelect: (v: string | null) => void;
  allLabel: string;
}) => (
  <div className="space-y-2">
    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</h4>
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
          !value
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
        }`}
      >
        {allLabel}
      </button>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onSelect(value === opt ? null : opt)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            value === opt
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const FilterPanel = ({
  state,
  onChange,
  categories,
  regions,
  sectors,
  isFr,
}: Omit<BlogToolbarProps, 'totalCount' | 'filteredCount'>) => (
  <div className="space-y-6">
    <FilterGroup
      label={isFr ? 'Catégorie' : 'Category'}
      value={state.category}
      options={categories}
      onSelect={(v) => onChange({ ...state, category: v })}
      allLabel={isFr ? 'Toutes' : 'All'}
    />
    {regions.length > 0 && (
      <FilterGroup
        label={isFr ? 'Région' : 'Region'}
        value={state.region}
        options={regions}
        onSelect={(v) => onChange({ ...state, region: v })}
        allLabel={isFr ? 'Toutes' : 'All'}
      />
    )}
    {sectors.length > 0 && (
      <FilterGroup
        label={isFr ? 'Secteur' : 'Sector'}
        value={state.sector}
        options={sectors}
        onSelect={(v) => onChange({ ...state, sector: v })}
        allLabel={isFr ? 'Tous' : 'All'}
      />
    )}
  </div>
);

export const BlogToolbar = ({
  state,
  onChange,
  categories,
  regions,
  sectors,
  totalCount,
  filteredCount,
  isFr,
}: BlogToolbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const labels = sortLabels(isFr);

  const activeFilters: { key: keyof BlogFilterState; label: string }[] = [];
  if (state.category) activeFilters.push({ key: 'category', label: state.category });
  if (state.region) activeFilters.push({ key: 'region', label: state.region });
  if (state.sector) activeFilters.push({ key: 'sector', label: state.sector });
  if (state.query) activeFilters.push({ key: 'query', label: `"${state.query}"` });

  const hasFilters = activeFilters.length > 0 || state.sort !== 'recent';

  const reset = () =>
    onChange({ query: '', category: null, region: null, sector: null, sort: 'recent' });

  const removeFilter = (key: keyof BlogFilterState) => {
    if (key === 'query') return onChange({ ...state, query: '' });
    onChange({ ...state, [key]: null });
  };

  return (
    <div className="space-y-4">
      {/* Search + Sort + Mobile filter trigger */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            type="search"
            aria-label={isFr ? 'Rechercher un article' : 'Search articles'}
            placeholder={isFr ? 'Rechercher un article, mot-clé, secteur...' : 'Search article, keyword, sector...'}
            value={state.query}
            onChange={(e) => onChange({ ...state, query: e.target.value })}
            className="w-full pl-10 pr-10 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition text-sm"
          />
          {state.query && (
            <button
              onClick={() => onChange({ ...state, query: '' })}
              aria-label={isFr ? 'Effacer la recherche' : 'Clear search'}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <Select value={state.sort} onValueChange={(v) => onChange({ ...state, sort: v as SortMode })}>
            <SelectTrigger className="w-[160px] h-12 rounded-xl">
              <ArrowUpDown className="h-4 w-4 mr-1 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-background z-50">
              {(Object.keys(labels) as SortMode[]).map((k) => (
                <SelectItem key={k} value={k}>
                  {labels[k]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Mobile filter trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="lg"
                className="lg:hidden h-12 rounded-xl gap-2 relative"
              >
                <SlidersHorizontal className="h-4 w-4" />
                {isFr ? 'Filtres' : 'Filters'}
                {activeFilters.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {activeFilters.length}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-background">
              <SheetHeader className="mb-6">
                <SheetTitle>{isFr ? 'Filtres' : 'Filters'}</SheetTitle>
              </SheetHeader>
              <FilterPanel
                state={state}
                onChange={onChange}
                categories={categories}
                regions={regions}
                sectors={sectors}
                isFr={isFr}
              />
              <div className="mt-8 flex flex-col gap-2">
                <Button onClick={() => setMobileOpen(false)} className="w-full">
                  {isFr ? 'Voir' : 'Show'} {filteredCount} {isFr ? 'articles' : 'articles'}
                </Button>
                {hasFilters && (
                  <Button variant="ghost" onClick={reset} className="w-full">
                    {isFr ? 'Réinitialiser les filtres' : 'Reset filters'}
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active filters chips + reset */}
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {filteredCount} / {totalCount} {isFr ? 'articles' : 'articles'} ·
          </span>
          {activeFilters.map((f) => (
            <Badge
              key={f.key}
              variant="secondary"
              className="gap-1 pl-2.5 pr-1 py-1 cursor-pointer hover:bg-secondary/80"
              onClick={() => removeFilter(f.key)}
            >
              {f.label}
              <X className="h-3 w-3" />
            </Badge>
          ))}
          <button
            onClick={reset}
            className="text-xs text-primary hover:underline ml-1 font-medium"
          >
            {isFr ? 'Réinitialiser' : 'Reset'}
          </button>
        </div>
      )}
    </div>
  );
};

export const BlogSidebarFilters = ({
  state,
  onChange,
  categories,
  regions,
  sectors,
  isFr,
}: Omit<BlogToolbarProps, 'totalCount' | 'filteredCount'>) => (
  <aside className="hidden lg:block sticky top-24 self-start w-64 shrink-0 space-y-6 rounded-xl border border-border bg-card p-5">
    <div>
      <h3 className="font-bold text-sm mb-1">{isFr ? 'Filtres' : 'Filters'}</h3>
      <p className="text-xs text-muted-foreground">
        {isFr ? 'Affinez votre recherche' : 'Refine your search'}
      </p>
    </div>
    <FilterPanel
      state={state}
      onChange={onChange}
      categories={categories}
      regions={regions}
      sectors={sectors}
      isFr={isFr}
    />
  </aside>
);
