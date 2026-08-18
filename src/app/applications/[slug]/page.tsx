import type { Metadata } from "next";
import { JobDetailClient } from "./job-detail-client";
import { demoApplications, getApplicationBySlug } from "@/data/applications";

type JobDetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demoApplications.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const application = getApplicationBySlug(slug);

  if (!application) {
    return { title: "Application | CareerPilot", description: "A job application tracked by OFZ in CareerPilot." };
  }

  const title = `${application.company} · ${application.role} | CareerPilot`;
  const description = `${application.stage} application for ${application.role} at ${application.company}, tracked by OFZ in CareerPilot.`;
  return {
    title,
    description,
    openGraph: { title, description, images: [] },
    twitter: { title, description, images: [] },
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  return <JobDetailClient slug={slug} initialApplication={getApplicationBySlug(slug) ?? null} />;
}
