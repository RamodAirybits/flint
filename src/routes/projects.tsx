import { createFileRoute } from "@tanstack/react-router";
import { PageStub } from "@/components/site/page-stub";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Projects — FLINT" }, { name: "description", content: "FLINT case studies & projects." }] }),
  component: () => (
    <PageStub
      number="07"
      eyebrow="Projects"
      title="Where FLINT is at work."
      description="Case studies from factories, construction sites, and processing plants where FLINT equipment is moving the work forward."
    />
  ),
});