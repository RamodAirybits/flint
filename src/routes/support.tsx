import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/site/page-stub";

export const Route = createFileRoute("/support")({
  head: () => ({ meta: [{ title: "Support — FLINT" }, { name: "description", content: "Support, manuals, brochures, and service." }] }),
  component: () => (
    <PageStub
      number="08"
      eyebrow="Support"
      title="Support that keeps machines running."
      description="Manuals, brochures, warranty, service requests, and spare parts inquiries — handled by a global service network."
    />
  ),
});