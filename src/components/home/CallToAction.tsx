import React from "react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export const CallToAction: React.FC = () => {
  return (
    <section className="ui-cta bg-signal py-20 text-fg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="border-t-2 border-current pt-4 text-sm font-bold">Have a project in mind?</p>

        <h2 className="reveal display mt-8 max-w-5xl text-[1.75rem] sm:text-5xl lg:text-6xl">
          Let&apos;s build your next app.
        </h2>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-lg leading-relaxed">
            Whether you need a full cross-platform mobile application, client management suite, or architecture consultation, I can help turn your idea into working software.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              href="/contact"
              variant="secondary"
              className="!border-ink bg-canvas hover:bg-fg"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Start a Conversation
            </Button>

            <Button
              href={siteConfig.links.github}
              variant="secondary"
              target="_blank"
              icon={<GithubIcon className="w-4 h-4" />}
            >
              Check GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
