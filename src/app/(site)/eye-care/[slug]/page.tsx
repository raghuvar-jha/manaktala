import {
  ServicePage,
  serviceMetadata,
  serviceParams,
} from "@/components/pages/ServicePage";

export const generateStaticParams = () => serviceParams("eye");

export async function generateMetadata({
  params,
}: PageProps<"/eye-care/[slug]">) {
  return serviceMetadata("eye", (await params).slug);
}

export default async function EyeCareServicePage({
  params,
}: PageProps<"/eye-care/[slug]">) {
  return <ServicePage department="eye" slug={(await params).slug} />;
}
