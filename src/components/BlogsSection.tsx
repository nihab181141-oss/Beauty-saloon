import { Calendar, User } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/salonData';
import { KnowMoreLink, SectionKicker } from './SalonDecorations';

interface BlogsSectionProps {
  onSelectBlog: (post: BlogPost) => void;
  onViewAllBlogs: () => void;
}

export function BlogsSection({
  onSelectBlog,
  onViewAllBlogs,
}: BlogsSectionProps) {
  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const sidePosts = BLOG_POSTS.filter((p) => p.id !== featuredPost.id);

  return (
    <section
      id="blogs"
      className="bg-[#F6F1EE] pt-8 pb-12 sm:pt-10 sm:pb-16"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center">
          <SectionKicker>Top Blogs</SectionKicker>

          <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.14] text-[#1D2129] text-balance mt-0.5">
            Latest News{' '}
            <span className="font-serif italic font-normal text-[#1D2129]">
              &amp;
            </span>{' '}
            Blogs
          </h2>

          <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#5C626E] max-w-[520px] mx-auto leading-relaxed">
            Seasonal beauty guides, bridal hair care advice, and honest insights from our studio artists.
          </p>
        </div>

        {/* Asymmetric Editorial Split matching mockup */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Featured Article */}
          <article className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onSelectBlog(featuredPost)}
              className="group w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-3xl"
            >
              <div className="w-full aspect-[4/3.2] sm:aspect-[4/3.4] rounded-t-[160px] rounded-b-[32px] overflow-hidden shadow-[0_14px_34px_rgba(29,33,41,0.08)] bg-[#E7DED8]">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px] font-medium text-[#2A2E39]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-[#E5B85A]" />
                  {featuredPost.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#E5B85A]" />
                  {featuredPost.author}
                </span>
              </div>

              <h3 className="mt-2 text-[19px] sm:text-[22px] font-semibold leading-snug text-[#1D2129] group-hover:text-[#F26C63] transition-colors text-balance">
                {featuredPost.title}
              </h3>

              <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#666C78] max-w-[500px]">
                {featuredPost.excerpt}
              </p>

              <span className="mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[#F26C63] group-hover:gap-3 transition-all">
                Read Full Blog
                <span aria-hidden="true">&rarr;</span>
              </span>
            </button>
          </article>

          {/* Right Compact Stacked Articles */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-[#E4D8D1]">
            {sidePosts.map((post) => (
              <article key={post.id} className="py-4 sm:py-5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => onSelectBlog(post)}
                  className="group w-full flex items-center gap-4 sm:gap-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-2xl p-1"
                >
                  <div className="w-20 h-20 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden shrink-0 shadow-[0_10px_22px_rgba(29,33,41,0.08)] bg-[#E7DED8]">
                    <img
                      src={post.image}
                      alt={post.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11.5px] sm:text-[12px] font-medium text-[#2A2E39]">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5B85A]" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5B85A]" />
                        {post.author}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-[14.5px] sm:text-[17px] md:text-[18px] font-semibold leading-snug text-[#1D2129] group-hover:text-[#F26C63] transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <KnowMoreLink label="View All Blogs" onClick={onViewAllBlogs} />
        </div>
      </div>
    </section>
  );
}
