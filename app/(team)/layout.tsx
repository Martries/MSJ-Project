// Layout for team bio pages. The Owl carousel is replaced by Swiper (imported in
// the template). Bootstrap is loaded before team-deets.css so the carousel
// styles still win.
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/team-deets.css";

export default function TeamLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>

      <main id="content">{children}</main>
    </>
  );
}
