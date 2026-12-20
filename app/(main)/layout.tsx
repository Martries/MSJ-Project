// Styles for the main site pages, in the original cascade order:
// Bootstrap 5 first, then the site's custom stylesheet.
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/styles.css";

import Navbar from "../components/Navbar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>

      {/* Boxicons 2.1.2 */}
      <link href="https://unpkg.com/boxicons@2.1.2/css/boxicons.min.css" rel="stylesheet" />
      {/* Font Awesome 6 — single source (replaces the original FA 5.15.4 CSS + FA
          kit). FA6 is required for fa-x-twitter / fa-tiktok, which 5.15.4 lacks. */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
      />

      <Navbar />
      <main id="content">{children}</main>
    </>
  );
}
