# Page inventory

Routes are declared in `src/App.jsx`.

| Page id | Route | Source file | Page type | Notes |
|---|---|---|---|---|
| home | / | `src/pages/Home.jsx` | Landing page | Sections come from `src/components/` |
| pricing | /pricing | `src/pages/Pricing.jsx` | Pricing page | Subscription plans |
| about | /about-us | `src/pages/AboutUs.jsx` | About page | |
| ai-landscape-design | /ai-landscape-design | `src/pages/AiGardenVision.jsx` | Feature landing page | `/ai-garden-vision` redirects here on the client |
| ai-garden-vision-redirect | /ai-garden-vision | `src/App.jsx` | Legacy redirect | React Router `Navigate` with `replace`; no server redirect is established |
| contact | /contact | `src/pages/Contact.jsx` | Contact page | Form posts to the external API |
| blog | /blog | `src/pages/Blog.jsx` | Blog index | Posts fetched from `${VITE_API_URL}/blogs?status=published` |
| blog-detail | /blog/:slug | `src/pages/BlogDetail.jsx` | Blog article | Post fetched from `${VITE_API_URL}/blogs/${slug}` |
| terms | /terms-and-conditions | `src/pages/TermandCondition.jsx` | Legal page | No `PageSeo` |
| privacy | /privacy-policy | `src/pages/privacyPolicy.jsx` | Legal page | No `PageSeo` |
| login | /login | `src/pages/Login.jsx` | Private admin | Not for indexing |
| blog-list | /blog-list | `src/pages/BlogList.jsx` | Private admin | Behind `ProtectedRoute` |
| blog-editor | /blog-editor, /blog-editor/:slug | `src/pages/BlogEditor.jsx` | Private admin | Behind `ProtectedRoute` |
| not-found | * | `src/pages/NotFound.jsx` | 404 page | Client-side only |

## Blog content

Blog posts live in the external API. This repository only contains the blog templates
(`src/pages/Blog.jsx`, `src/pages/BlogDetail.jsx`, `src/components/BlogPreview.jsx`,
`src/components/BlogInlineCTA.jsx`). Improve those templates in source. Save new article
drafts under `work/drafts/` and list them in the pull request so an editor can publish them.

## Shared components

`src/components/Navbar.jsx` and `src/components/Footer.jsx` provide navigation.
`src/components/FaqSection.jsx` renders FAQ content from `src/data/faqContent.js`.
Styles live in `src/index.css` and inline styles inside pages.

## Content evidence boundary

The three teaser cards in `src/components/BlogPreview.jsx` are local marketing examples,
not an inventory of published API posts. Their titles have no article destinations in
that component. Published slugs, article bodies, publication state, and API availability
were not fetched during setup. Do not add guessed article URLs to a sitemap or treat
these teasers as confirmed published articles.
