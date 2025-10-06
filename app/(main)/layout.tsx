import Header from "@/components/header/Header";
import TopBanner from "@/components/header/TopBanner";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Site Announcement and Header */}
      <TopBanner />
      <Header />
      <main>{children}</main>
    </>
  );
}
