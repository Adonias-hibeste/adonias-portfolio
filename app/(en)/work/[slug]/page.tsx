import { ProjectPage, projectMetadata, projectParams } from "@/components/pages/Pages";

type Params = Promise<{ slug: string }>;

// Only the pages listed below exist. Any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams();
}

export async function generateMetadata({ params }: { params: Params }) {
  return projectMetadata("en", (await params).slug);
}

export default async function Page({ params }: { params: Params }) {
  return <ProjectPage lang="en" slug={(await params).slug} />;
}
