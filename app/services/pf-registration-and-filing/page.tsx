import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { pageMetadata } from "@/lib/page-metadata";
import { getService } from "@/lib/services-content";

const service = getService("pf-registration-and-filing");

export const metadata: Metadata = pageMetadata({
  path: service.path,
  title: service.metaTitle,
  description: service.metaDescription,
});

export default function Page() {
  return <ServicePage service={service} />;
}
