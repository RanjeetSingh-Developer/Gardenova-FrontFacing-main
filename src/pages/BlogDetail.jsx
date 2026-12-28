import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DownloadCTA from "../components/DownloadCTA";
import BlogInlineCTA from "../components/BlogInlineCTA";

import leaf from "../assets/leaf-img2.png";
import author from "../assets/blog-author.png";
import detailImg from "../assets/blog-detail-img.jpg";
import NotFound from "./NotFound";
import PageSeo, { buildUrl, createPageSchema } from "../components/PageSeo";
import { PlayStoreBtn } from "../components/common";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

const AppleStoreIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="31" viewBox="0 0 26 31" fill="none"><path d="M21.0681 16.0972C21.0834 14.937 21.3991 13.7994 21.9857 12.7903C22.5724 11.7812 23.4109 10.9334 24.4234 10.3257C23.7802 9.4289 22.9317 8.69087 21.9453 8.17023C20.9588 7.64959 19.8616 7.36068 18.7408 7.32644C16.3499 7.08143 14.0321 8.72319 12.8137 8.72319C11.5718 8.72319 9.69599 7.35077 7.67601 7.39134C6.36945 7.43255 5.09609 7.80349 3.98002 8.46801C2.86395 9.13252 1.94323 10.068 1.30756 11.1832C-1.44597 15.8376 0.607917 22.678 3.24561 26.4403C4.56532 28.2826 6.10766 30.3405 8.12581 30.2675C10.1007 30.1875 10.8383 29.0381 13.2221 29.0381C15.5838 29.0381 16.2758 30.2675 18.3349 30.2211C20.454 30.1875 21.7892 28.3706 23.0626 26.5109C24.0108 25.1982 24.7404 23.7474 25.2245 22.2122C23.9933 21.7038 22.9427 20.8529 22.2036 19.7655C21.4645 18.678 21.0696 17.4023 21.0681 16.0972Z" fill="#012411"></path><path d="M17.1789 4.85209C18.3343 3.49791 18.9036 1.75733 18.7657 0C17.0005 0.18101 15.3699 1.00469 14.1988 2.30691C13.6263 2.94308 13.1878 3.68319 12.9084 4.48492C12.6289 5.28665 12.5141 6.13429 12.5705 6.97937C13.4534 6.98824 14.3269 6.8014 15.1251 6.43292C15.9234 6.06444 16.6256 5.52393 17.1789 4.85209Z" fill="#012411"></path></svg>
);

const GooglePlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="27" height="31" viewBox="0 0 27 31" fill="none"><path d="M12.3661 14.4558L0.113007 27.7544C0.114157 27.7568 0.114157 27.7603 0.115308 27.7627C0.491635 29.2067 1.78058 30.2694 3.31121 30.2694C3.92346 30.2694 4.49773 30.0999 4.9903 29.8034L5.02943 29.7798L18.8212 21.6418L12.3661 14.4558Z" fill="#012411"></path><path d="M24.7617 12.1912L24.7502 12.183L18.7958 8.65353L12.0875 14.758L18.8199 21.6403L24.7422 18.1462C25.7802 17.5719 26.4857 16.4527 26.4857 15.1628C26.4857 13.88 25.7906 12.7667 24.7617 12.1912Z" fill="#012411"></path><path d="M0.112783 2.514C0.0391288 2.79174 0 3.08361 0 3.38489V26.8847C0 27.186 0.0391288 27.4778 0.113934 27.7544L12.7871 14.7958L0.112783 2.514Z" fill="#012411"></path><path d="M12.4566 15.1346L18.7977 8.65119L5.0221 0.483692C4.52148 0.176528 3.93685 -1.92053e-06 3.31194 -1.92053e-06C1.78131 -1.92053e-06 0.490064 1.06507 0.113737 2.51027C0.113737 2.51144 0.112587 2.51262 0.112587 2.5138L12.4566 15.1346Z" fill="#012411"></path></svg>
);

function BlogSidebarCTA() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const [fixedStyle, setFixedStyle] = useState(null);

  useEffect(() => {
    const NAV_OFFSET = 96;

    const updatePosition = () => {
      const container = containerRef.current;
      const card = cardRef.current;
      if (!container || !card) return;

      if (window.innerWidth < 992) {
        setFixedStyle(null);
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const cardHeight = card.offsetHeight;
      const containerTop = containerRect.top + window.scrollY;
      const containerBottom = containerTop + container.offsetHeight;
      const scrollY = window.scrollY;
      const fixedTop = scrollY + NAV_OFFSET;
      const fixedBottom = fixedTop + cardHeight;

      if (fixedTop < containerTop) {
        setFixedStyle(null);
        return;
      }

      if (fixedBottom > containerBottom) {
        setFixedStyle({
          position: "absolute",
          top: `${container.offsetHeight - cardHeight}px`,
          left: 0,
          width: "100%",
        });
        return;
      }

      setFixedStyle({
        position: "fixed",
        top: `${NAV_OFFSET}px`,
        left: `${containerRect.left}px`,
        width: `${containerRect.width}px`,
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  return (
    <div className="right-content" ref={containerRef}>
      <div
        className="blog-sidebar-cta-sticky"
        ref={cardRef}
        style={fixedStyle ?? undefined}
      >
        <div className="blog-sidebar-cta-card">
          
          <div className="blog-sidebar-cta-icon" aria-hidden="true">
            <span>🌿</span>
          </div>
          <h2 className="blog-sidebar-cta-title">Your Garden, In Your Pocket</h2>
          <p className="blog-sidebar-cta-text">
            Track your garden&apos;s health, get AI care alerts, and never miss a watering day.
          </p>
          <div className="blog-sidebar-cta-buttons">
            <a href="/contact" className="blog-store-btn" aria-label="Download on the App Store">
              <span className=" blog-store-btn-icon">
                <AppleStoreIcon />
              </span>
              <span className="blog-store-btn-copy">
                <span className="blog-store-btn-small">COMING SOON ON
                  
                </span>
                <span className="blog-store-btn-big">App Store</span>
              </span>
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.gardenova.digisoft" className="blog-store-btn" aria-label="Get it on Google Play">
              <span className="  btn-store blog-store-btn-icon">
                <GooglePlayIcon />
              </span>
              <span className="blog-store-btn-copy">
                <span className="blog-store-btn-small"></span>
                <span className="blog-store-btn-big">Google play</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogDetail() {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);


  useEffect(() => {
    if (!slug) return;

    const fetchPost = async () => {
      setLoading(true);
      setError(null);
      setNotFound(false);
      try {
        const res = await fetch(`${API_BASE}/blogs/${slug}`);

        if (res.status === 404) {
          setNotFound(true);
          return;
        }

        if (!res.ok) {
          throw new Error("Post not found");
        }

        const data = await res.json();

        // handle APIs that return 200 with an empty/"not found" payload
        if (!data?.post) {
          setNotFound(true);
          return;
        }

        setPost(data.post);
      } catch (err) {
        setError("Failed to load this blog post.");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  const bannerUrl = post?.banner_url || detailImg;
  const seoDescription =
    post?.meta_description ||
    post?.excerpt ||
    "Read the latest Gardenova gardening guide and expert plant care insights.";

  const publishedDate = post
    ? new Date(post.published_at || post.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const blogSchema = post
    ? createPageSchema(
        {
          "@type": "BlogPosting",
          "@id": `${buildUrl(`/blog/${post.slug}`)}#article`,
          headline: post.title,
          description: seoDescription,
          image: post.banner_url || post.thumbnail_url || "https://gardenova.ai/og-image.jpg",
          datePublished: post.published_at || post.created_at,
          dateModified: post.updated_at || post.published_at || post.created_at,
          mainEntityOfPage: buildUrl(`/blog/${post.slug}`),
          author: {
            "@type": "Person",
            name: post.author || "Gardenova",
          },
          publisher: { "@id": "https://gardenova.ai/#organization" },
        },
        []
      )
    : null;

  if (loading) {
    return (
      <div className="gardenova-app page-shell blog-detail-page" id="top">
        {/* <Canonical overridePath={`/blog/${post.slug}`} /> */}
        <Navbar onHero />
        <main aria-label="Blog detail">
          <section className="blog-detail-main">
            <div className="blog-detail-container" style={{ padding: "80px 0", textAlign: "center", color: "#888" }}>
              Loading...
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }
   if (notFound) {
    return <NotFound />;
  }

  if (error || !post) {
    return (
      <div className="gardenova-app page-shell blog-detail-page" id="top">
        <Navbar onHero />
        <main aria-label="Blog detail">
          <section className="blog-detail-main">
            <div className="blog-detail-container" style={{ padding: "80px 0", textAlign: "center", color: "#888" }}>
              {error || "Post not found."}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="gardenova-app page-shell blog-detail-page" id="top">
      <PageSeo
        title={`${post.title} | Gardenova Blog`}
        description={seoDescription}
        path={`/blog/${post.slug}`}
        image={post.banner_url || post.thumbnail_url || "https://gardenova.ai/og-image.jpg"}
        type="article"
        schema={blogSchema}
      />
      <Navbar onHero />

      <style>{`
  /* =========================
     BLOG TABLE FIX
  ========================= */

  /* Override global.css pricing table styles that bleed into blog content */
  #blog-detail-content table tr td:nth-child(1),
  #blog-detail-content table tr th:nth-child(1),
  #blog-detail-content table tr td:nth-child(2),
  #blog-detail-content table tr th:nth-child(2),
  #blog-detail-content table tr td:nth-child(3),
  #blog-detail-content table tr th:nth-child(3),
  #blog-detail-content table tr td:nth-child(4),
  #blog-detail-content table tr th:nth-child(4),
  #blog-detail-content table tr td:nth-child(5),
  #blog-detail-content table tr th:nth-child(5) {
    display: table-cell !important;
    background: unset !important;
    border: 1px solid #d9d9d9 !important;
    font-size: 15px !important;
    font-weight: unset !important;
    line-height: 1.6 !important;
    color: #333 !important;
  }

  /* Table reset */
  #blog-detail-content table {
    width: 100% !important;
    border-collapse: collapse !important;
    border-spacing: 0 !important;
    table-layout: auto !important;
    background: #fff !important;
    margin: 20px 0 !important;
  }

  /* Header + Data Cells */
  #blog-detail-content th,
  #blog-detail-content td {
    display: table-cell !important;
    border: 1px solid #d9d9d9 !important;
    padding: 14px 16px !important;
    font-size: 15px !important;
    line-height: 1.6 !important;
    color: #333 !important;
    vertical-align: middle !important;
    word-break: normal !important;
    overflow-wrap: anywhere !important;
    box-sizing: border-box !important;
  }

  /* Header Styling */
  #blog-detail-content th {
    background: #f7f7f7 !important;
    font-weight: 600 !important;
    text-align: center !important;
    white-space: normal !important;
  }

  /* Paragraphs inside cells */
  #blog-detail-content td p,
  #blog-detail-content th p {
    margin: 0 !important;
  }

  /* Lists inside cells */
  #blog-detail-content td ul,
  #blog-detail-content td ol {
    margin: 0 !important;
    padding-left: 18px !important;
  }

  /* Zebra rows */
  #blog-detail-content tbody tr:nth-child(even) {
    background: #fafafa !important;
  }

  /* Hover */
  #blog-detail-content tbody tr:hover {
    background: #f3f3f3 !important;
  }

  /* Full-width tables on desktop */
  #blog-detail-content table {
    display: table !important;
    width: 100% !important;
    min-width: 100% !important;
    table-layout: auto !important;
  }

  /* Scroll on smaller screens instead of squeezing columns */
  @media (max-width: 992px) {
    #blog-detail-content table {
      display: block !important;
      width: max-content !important;
      max-width: 100% !important;
      overflow-x: auto !important;
      -webkit-overflow-scrolling: touch !important;
      margin: 16px 0 !important;
    }

    #blog-detail-content th,
    #blog-detail-content td {
      padding: 10px !important;
      font-size: 14px !important;
      white-space: normal !important;
    }
  }
`}</style>

      <main aria-label="Blog detail">
        <section className="blog-detail-main">
          <img src={leaf} alt="" className="blog-detail-hero-img" />
          <img src={leaf} alt="" className="blog-detail-hero-img1" />

          <div className="blog-detail-container">
            <div className="left-content">
              <div className="blog-detail-content">
                <h1>{post.title}</h1>
                <div className="blog-detail-author">
                  <img src={author} alt="Author" />
                  <div>
                    <h2>{post.author || "Gardenova Team"}</h2>
                    <p>{publishedDate}</p>
                  </div>
                </div>
              </div>

              <div className="blog-detail-description">
                <img src={bannerUrl} alt={post.title} className="blog-detail-img" />
                {/* Render HTML content – now with ID wrapper */}
                <div id="blog-detail-content" className="blog-content">
                  {(() => {
                    const htmlMarker = "<!--CTA_MARKER-->";
                    const textMarker = "[CTA_PLACEMENT]";
                    
                    let contentToRender = post.content || "";
                    
                    // Check which marker is being used
                    const hasHtmlMarker = contentToRender.includes(htmlMarker);
                    const hasTextMarker = contentToRender.includes(textMarker);
                    const activeMarker = hasHtmlMarker ? htmlMarker : hasTextMarker ? textMarker : null;
                    
                    console.log("Blog content length:", contentToRender.length);
                    console.log("Has HTML marker:", hasHtmlMarker);
                    console.log("Has text marker:", hasTextMarker);
                    console.log("Active marker:", activeMarker);
                    
                    // If markers found, split content and render with CTAs
                    if (activeMarker) {
                      const contentParts = contentToRender.split(activeMarker);
                      console.log("Number of sections:", contentParts.length);
                      
                      return (
                        <>
                          {contentParts.map((part, index) => (
                            <div key={index}>
                              {part && <div dangerouslySetInnerHTML={{ __html: part }} />}
                              {index < contentParts.length - 1 && (
                                <div style={{ margin: "32px 0" }}>
                                  <BlogInlineCTA />
                                </div>
                              )}
                            </div>
                          ))}
                        </>
                      );
                    }
                    
                    // No markers found, render normally
                    return <div dangerouslySetInnerHTML={{ __html: contentToRender }} />;
                  })()}
                </div>
              </div>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 24 }}>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "rgba(1,175,85,.08)",
                        border: "1px solid rgba(1,175,85,.25)",
                        color: "#01AF55",
                        borderRadius: 20,
                        padding: "4px 12px",
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* CTA Section */}
              <div style={{ marginTop: 48 }}>
                <DownloadCTA className="blog-detail-cta" />
              </div>
            </div>

            <BlogSidebarCTA />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}