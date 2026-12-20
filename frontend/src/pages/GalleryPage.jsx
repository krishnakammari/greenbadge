import { useState } from 'react';
import { X, MapPin, Maximize2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { GALLERY_ITEMS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const CATEGORIES = ['All', 'Corporate', 'Residential', 'Training', 'Operations', 'Events'];

export function GalleryPage() {
  usePageMeta('Gallery', 'Browse photos of GreenBadge security guards, corporate teams, morning training drills, fire safety sessions, and our Hyderabad control room.');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  const items = category === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === category);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Photo Gallery"
        title="GreenBadge in Action Across Hyderabad"
        description="Real-world scenes from our training academy, residential gates, IT park lobbies, industrial inspections, and 24/7 command center."
        breadcrumbs={[{ label: 'Gallery' }]}
        image="/images/guard-event.jpg"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'bg-forest-50 text-forest-800 hover:bg-forest-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-charcoal-200 bg-white text-left shadow-sm hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-charcoal-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-forest-950/0 group-hover:bg-forest-950/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-900 shadow-lg">
                        <Maximize2 className="h-5 w-5" />
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 rounded-full bg-forest-950/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-charcoal-950 group-hover:text-forest-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-charcoal-500">
                      <MapPin className="h-3.5 w-3.5 text-forest-700" />
                      {item.location}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/90 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-charcoal-900 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[70vh] w-full object-contain bg-black"
            />
            <div className="p-6">
              <span className="rounded-full bg-forest-800 px-3 py-0.5 text-[11px] font-bold text-brass-500">
                {selected.category}
              </span>
              <h3 className="mt-2 text-xl font-bold">{selected.title}</h3>
              <p className="mt-1 text-sm text-charcoal-300">{selected.caption}</p>
              <p className="mt-2 text-xs text-forest-100/70 inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#5cd19e]" /> {selected.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
