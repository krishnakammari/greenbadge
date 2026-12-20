import { useState } from 'react';
import { Calendar, Clock, User, X, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { BLOG_POSTS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function BlogPage() {
  usePageMeta('Blog & News', 'Insights on PSARA compliance, gated community safety, fire drills, industrial loss prevention, and GreenBadge updates.');
  const [category, setCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category))];
  const filtered = category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Blog & News"
        title="Security Insights, Guides & GreenBadge Updates"
        description="Practical articles for Hyderabad apartment associations, facility managers, HR teams, and industrial leaders."
        breadcrumbs={[{ label: 'Blog & News' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-forest-800 text-white'
                    : 'bg-forest-50 text-forest-800 hover:bg-forest-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.05}>
                <article
                  onClick={() => setActivePost(post)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm hover:border-forest-700/40 hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden bg-charcoal-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-forest-950/85 px-3 py-1 text-[11px] font-bold text-brass-500 backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-4 text-[11px] font-medium text-charcoal-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold leading-snug text-charcoal-950 group-hover:text-forest-800">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-600">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-charcoal-100 pt-4 text-xs">
                      <span className="font-medium text-charcoal-500 inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5" /> {post.author}
                      </span>
                      <span className="font-bold text-forest-800 inline-flex items-center gap-1">
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/80 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="sticky top-4 float-right mr-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-950/80 text-white hover:bg-charcoal-950 cursor-pointer"
              aria-label="Close article"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activePost.image}
              alt={activePost.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-6 sm:p-10">
              <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-bold text-forest-800 border border-forest-800/15">
                {activePost.category}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-charcoal-950 sm:text-3xl">
                {activePost.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-charcoal-500 border-b border-charcoal-200 pb-4">
                <span className="inline-flex items-center gap-1">
                  <User className="h-3.5 w-3.5" /> {activePost.author}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {activePost.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {activePost.readTime}
                </span>
              </div>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal-700 sm:text-base">
                {activePost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
