import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DownloadCTA from "../components/DownloadCTA";
import PageSeo, {
  createBreadcrumb,
  createPageSchema,
} from "../components/PageSeo";

import heroBg from "../assets/blog-front.jpg";
import leaf from "../assets/leaf-img2.png";
import blogPost from "../assets/blog-post.jpg";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

const blogSchema = createPageSchema(
  {
    "@type": "CollectionPage",
    "@id": "https://gardenova.ai/blog#webpage",
    url: "https://gardenova.ai/blog",
    name: "Gardenova AI Blog | Smart Gardening App Tips & Ideas",
    description:
      "Explore Gardenova AI blog tips and ideas for smarter gardening, plant care, garden design, plant identification, and growing healthier plants with ease.",
    isPartOf: { "@id": "https://gardenova.ai/#website" },
    about: { "@id": "https://gardenova.ai/#app" },
    breadcrumb: { "@id": "https://gardenova.ai/blog#breadcrumb" },
    inLanguage: "en-US",
    mainEntity: { "@id": "https://gardenova.ai/blog#blog" },
  },
  [
    {
      "@type": "Blog",
      "@id": "https://gardenova.ai/blog#blog",
      url: "https://gardenova.ai/blog",
      name: "Gardenova Blog",
      publisher: { "@id": "https://gardenova.ai/#organization" },
    },
    createBreadcrumb("/blog", "Blog"),
  ]
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M12.5 4H3.5C3.22386 4 3 4.22386 3 4.5V12.5C3 12.7761 3.22386 13 3.5 13H12.5C12.7761 13 13 12.7761 13 12.5V4.5C13 4.22386 12.7761 4 12.5 4Z"
      fill="#01AF55"
    />
    <path d="M13 4H3V6.5H13V4Z" fill="#01AF55" />
    <path
      d="M6 2.5H5.5C5.22386 2.5 5 2.72386 5 3V5C5 5.27614 5.22386 5.5 5.5 5.5H6C6.27614 5.5 6.5 5.27614 6.5 5V3C6.5 2.72386 6.27614 2.5 6 2.5Z"
      fill="#01AF55"
    />
    <path
      d="M10.5 2.5H10C9.72386 2.5 9.5 2.72386 9.5 3V5C9.5 5.27614 9.72386 5.5 10 5.5H10.5C10.7761 5.5 11 5.27614 11 5V3C11 2.72386 10.7761 2.5 10.5 2.5Z"
      fill="#01AF55"
    />
    <path d="M13 6H3V6.5H13V6Z" fill="#DDE5DD" />
    <path d="M6 9L7.5 10.5L10.5 7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 10 10" fill="none">
    <path
      d="M5 0C3.67392 0 2.40215 0.526784 1.46447 1.46447C0.526784 2.40215 0 3.67392 0 5C0 6.32608 0.526784 7.59785 1.46447 8.53553C2.40215 9.47322 3.67392 10 5 10C5.65661 10 6.30679 9.87067 6.91342 9.6194C7.52004 9.36812 8.07124 8.99983 8.53553 8.53553C8.99983 8.07124 9.36812 7.52004 9.6194 6.91342C9.87067 6.30679 10 5.65661 10 5C10 4.34339 9.87067 3.69321 9.6194 3.08658C9.36812 2.47995 8.99983 1.92876 8.53553 1.46447C8.07124 1.00017 7.52004 0.631876 6.91342 0.380602C6.30679 0.129329 5.65661 0 5 0ZM7.45789 5.43895L5.56316 7.33368C5.50786 7.38898 5.44222 7.43284 5.36998 7.46276C5.29773 7.49269 5.2203 7.50809 5.14211 7.50809C5.06391 7.50809 4.98648 7.49269 4.91423 7.46276C4.84199 7.43284 4.77635 7.38898 4.72105 7.33368C4.66576 7.27839 4.6219 7.21275 4.59197 7.1405C4.56205 7.06826 4.54665 6.99083 4.54665 6.91263C4.54665 6.83443 4.56205 6.757 4.59197 6.68476C4.6219 6.61252 4.66576 6.54687 4.72105 6.49158L5.63158 5.58947H2.96211C2.88414 5.58947 2.80694 5.57412 2.73491 5.54428C2.66288 5.51445 2.59744 5.47072 2.54231 5.41559C2.48718 5.36046 2.44345 5.29501 2.41361 5.22298C2.38378 5.15095 2.36842 5.07375 2.36842 4.99579C2.36842 4.91783 2.38378 4.84063 2.41361 4.7686C2.44345 4.69657 2.48718 4.63112 2.54231 4.57599C2.59744 4.52086 2.66288 4.47713 2.73491 4.4473C2.80694 4.41746 2.88414 4.40211 2.96211 4.40211H5.61895L4.72316 3.50526C4.61149 3.39359 4.54875 3.24214 4.54875 3.08421C4.54875 2.92629 4.61149 2.77483 4.72316 2.66316C4.83483 2.55149 4.98629 2.48875 5.14421 2.48875C5.30214 2.48875 5.45359 2.55149 5.56526 2.66316L7.46 4.55789C7.51765 4.61569 7.56267 4.68483 7.59221 4.76093C7.62175 4.83704 7.63515 4.91844 7.63158 5V5.01895C7.63175 5.09695 7.61649 5.17421 7.58668 5.24629C7.55687 5.31837 7.5131 5.38385 7.45789 5.43895Z"
      fill="white"
    />
  </svg>
);

const BlogPostCard = ({ post }) => {
  const imageUrl = post.thumbnail_url || post.banner_url || blogPost;

  const date = new Date(post.published_at || post.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link to={`/blog/${post.slug}`} className="blog-post">
      <img src={imageUrl} alt={post.title} className="blog-image" />
      <h3>
        <CalendarIcon />
        {date}
      </h3>
      <h2>{post.title}</h2>
      <p>{post.excerpt || ""}</p>
      <span className="read-more-btn">
        Read More
        <ArrowIcon />
      </span>
    </Link>
  );
};

const SkeletonCard = () => (
  <div className="blog-post" style={{ opacity: 0.5 }}>
    <div className="blog-image" style={{ background: "#e0e0e0", height: 200, borderRadius: 8 }} />
    <h3 style={{ background: "#e0e0e0", height: 16, width: 140, borderRadius: 4, margin: "12px 0 8px" }} />
    <h2 style={{ background: "#e0e0e0", height: 20, width: "90%", borderRadius: 4, marginBottom: 8 }} />
    <p style={{ background: "#e0e0e0", height: 14, width: "70%", borderRadius: 4 }} />
  </div>
);

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/blogs?status=published`);
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data.posts || []);
      } catch (err) {
        setError("Failed to load blog posts.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="gardenova-app page-shell blog-page" id="top">
      <PageSeo
        title="Gardenova AI Blog | Smart Gardening App Tips & Ideas"
        description="Explore Gardenova AI blog tips and ideas for smarter gardening, plant care, garden design, plant identification, and growing healthier plants with ease."
        path="/blog"
        schema={blogSchema}
      />
      <Navbar onHero />

      <main aria-label="Blog">
        <section className="hero blog-hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="blog-hero-content">
            <h1>
              Gardening Tips, <span style={{ color: "#01AF55" }}>Plant Care Guides</span> and Growing Stories
            </h1>
            <p>
              Expert gardening advice, AI garden planning tips, and seasonal guides written for real gardeners
              by people who genuinely love what they grow. Whether you are just starting or have been gardening
              for years, there is something here for every plant lover.
            </p>
          </div>
        </section>

        <section className="blog-content">
          <img src={leaf} alt="" className="leaf-image" />
          <img src={leaf} alt="" className="leaf-image2" />

          <div className="blog-grid">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            ) : error ? (
              <p style={{ color: "#888", gridColumn: "1/-1", textAlign: "center", padding: "40px 0" }}>
                {error}
              </p>
            ) : posts.length === 0 ? (
              <p style={{ color: "#888", gridColumn: "1/-1", textAlign: "center", padding: "40px 0" }}>
                No posts found yet.
              </p>
            ) : (
              posts.map((post) => <BlogPostCard key={post.id} post={post} />)
            )}
          </div>
        </section>

        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}