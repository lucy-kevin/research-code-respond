import type { Metadata } from "next";
import Partnership from "@/components/Partnership";
import Partners from "@/components/Partners";
import PartnerHelp from "@/components/PartnerHelp";
import BootcampMoments from "@/components/BootcampMoments";
import PageBanner from "@/components/PageBanner";
import { getSiteContent } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Partner with us — Research Code Respond",
  description:
    "Four partnership tiers, plus in-kind support: mentorship time, software licences, and cloud credits are equally welcome.",
};

export default async function PartnerPage() {
  const content = await getSiteContent();

  return (
    <main className="bg-[#FAF9F5] pt-[72px]">
      <PageBanner
        eyebrow="Support the work"
        title="Partner with us"
        description={content.partnership.subheading}
        media={{ image: "/photos/rcr-education.jpg" }}
        variant="grape"
      />
      <Partnership content={content.partnership} />
      <PartnerHelp
        content={content.partnerHelp}
        interestUrl={content.bootcamp.interestUrl}
        buttonLabel={content.bootcamp.partnerButtonLabel}
      />
      <BootcampMoments
        content={content.moments}
        pick={[0, 1, 4]}
        heading="The bootcamp in action"
        subheading="Demo Day, live check-ins and the results session from the 2026 bootcamp."
      />
      <Partners content={content.partners} />
    </main>
  );
}
