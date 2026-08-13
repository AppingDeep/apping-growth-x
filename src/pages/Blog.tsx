import { ArrowRight, CalendarDays, FileSearch, Handshake, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const posts = [
  {
    product: "Hunter",
    category: "AI Lead Generation",
    title: "From Cold Lists to Qualified Meetings: A Smarter Approach to B2B Prospecting",
    excerpt:
      "See how AI-driven prospecting, lead scoring, and coordinated outreach help sales teams focus on the decision-makers most likely to convert.",
    date: "August 12, 2026",
    readTime: "5 min read",
    href: "/#hunter",
    icon: Search,
    color: "#e98556",
  },
  {
    product: "Compass",
    category: "Content Intelligence",
    title: "Stop Guessing What to Post: Build Content Around Real Search Demand",
    excerpt:
      "Learn how keyword scoring, brand-aware scripts, and an intelligent content calendar can turn audience demand into a consistent publishing plan.",
    date: "August 10, 2026",
    readTime: "6 min read",
    href: "/#compass",
    icon: FileSearch,
    color: "#60486c",
  },
  {
    product: "Closer",
    category: "Relationship Intelligence",
    title: "The Client Memory Problem—and How AI Helps Teams Solve It",
    excerpt:
      "Discover how meeting capture, conversation history, warm openers, and automatic follow-ups help teams build stronger client relationships over time.",
    date: "August 8, 2026",
    readTime: "5 min read",
    href: "/#closer",
    icon: Handshake,
    color: "#312f58",
  },
];

export default function Blog() {
  return (
    <div>
      <SEO
        title="Apping Growth Blog | AI Sales, Content & Client Relationships"
        description="Practical ideas for using AI lead generation, content intelligence, and relationship intelligence to grow your business."
        canonical="/blog"
      />
      <Header />
      <main className="min-h-[70vh] pt-[72px]">
        <section className="bg-[#f8f6fb] py-20 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#60486c]">Blog</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Notes on growth, AI, and outsourcing.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#635c7a]">
            Practical ideas for finding the right prospects, creating content people want, and building client relationships that last.
          </p>
        </section>

        <section className="py-20">
          <div className="container grid gap-6 md:grid-cols-3">
            {posts.map((post) => {
              const Icon = post.icon;
              return (
                <article key={post.product} className="group flex overflow-hidden rounded-2xl border border-[#e8e3f0] bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <Link to={post.href} className="flex w-full flex-col">
                    <div className="relative flex h-44 items-center justify-center bg-[#f8f6fb]">
                      <div className="absolute inset-0 opacity-[.08]" style={{ background: `radial-gradient(circle at center, ${post.color}, transparent 68%)` }} />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm" style={{ color: post.color }}>
                        <Icon size={30} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: post.color }}>{post.category}</p>
                        <span className="rounded-full bg-[#f8f6fb] px-2.5 py-1 text-xs font-bold text-[#635c7a]">{post.product}</span>
                      </div>
                      <h2 className="mt-4 text-xl leading-7 group-hover:text-[#e98556]">{post.title}</h2>
                      <p className="mt-3 flex-1 text-sm leading-6 text-[#635c7a]">{post.excerpt}</p>
                      <div className="mt-5 flex items-center gap-3 border-t border-[#e8e3f0] pt-4 text-xs text-[#9c97ae]">
                        <CalendarDays size={13} />
                        <span>{post.date}</span><span>·</span><span>{post.readTime}</span>
                      </div>
                      <span className="mt-4 inline-flex items-center text-sm font-bold text-[#e98556]">Explore {post.product}<ArrowRight className="ml-1.5 transition-transform group-hover:translate-x-1" size={15} /></span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
