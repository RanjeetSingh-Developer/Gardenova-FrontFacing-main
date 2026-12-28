import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NotFound = () => (
  <div style={{ textAlign: "center", padding: "80px 20px" }}>
    <Helmet>
      <title>Page Not Found | Gardenova</title>
      <meta name="robots" content="noindex, follow" />
    </Helmet>
    <h1>404</h1>
    <p>Page not found.</p>
    <Link to="/">Go back home</Link>
  </div>
);

export default NotFound;
