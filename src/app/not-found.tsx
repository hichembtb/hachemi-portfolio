import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <div data-companion-mood="puzzled" className="ui-404 max-w-7xl mx-auto w-full px-4 pt-28 pb-24 text-fg sm:px-6 md:pt-36 lg:px-8">
      <SectionHeading as="h1" label="404" title="Page not found" />
      <Link href="/" className="btn btn-signal">
        Back to home
      </Link>
    </div>
  );
}
