import {
  ServicePage,
  serviceMetadata,
  serviceParams,
} from "@/components/pages/ServicePage";

export const generateStaticParams = () => serviceParams("maternity");

export async function generateMetadata({
  params,
}: PageProps<"/maternity/[slug]">) {
  return serviceMetadata("maternity", (await params).slug);
}

export default async function MaternityServicePage({
  params,
}: PageProps<"/maternity/[slug]">) {
  return <ServicePage department="maternity" slug={(await params).slug} />;
}
