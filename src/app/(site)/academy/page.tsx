import type { Metadata } from "next";
import Academy from "@/components/Academy";
import FellowsGrid from "@/components/FellowsGrid";
import Problems from "@/components/Problems";
import BootcampInterest from "@/components/BootcampInterest";
import BootcampMoments from "@/components/BootcampMoments";
import PageBanner from "@/components/PageBanner";
import { getFellows, getSiteContent } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Academy — Research Code Respond",
  description:
    "Research Code Academy Bootcamp 2026: a 12-week fully online program running June to August 2026. 53 fellows from 14 countries completed it, working on six real community problems.",
};

export default async function AcademyPage() {
  const [fellows, content] = await Promise.all([
    getFellows(),
    getSiteContent(),
  ]);

  return (
    <main className="bg-[#FAF9F5] pt-[72px]">
      <PageBanner
        eyebrow="Bootcamp 2026"
        title="Academy"
        description="A fully online, twelve-week bootcamp where fellows build solutions to real community problems."
        media={{ image: "/photos/academy-session.jpg", position: "center 30%" }}
        variant="violet"
      />
      <Academy content={content.academy} />
      <Problems content={content.problems} />
      <BootcampMoments content={content.moments} pick={[0, 1, 4]} />
      <FellowsGrid fellows={fellows.filter((f) => f.graduated)} />
      <BootcampInterest content={content.bootcamp} />
    </main>
  );
}
