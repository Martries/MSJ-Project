import Navbar from "../components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/speaker-bio.css";

import Footer from "../components/Footer";

export default function BioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>

      <link href="https://unpkg.com/boxicons@2.1.2/css/boxicons.min.css" rel="stylesheet" />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
      />

      <Navbar />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
