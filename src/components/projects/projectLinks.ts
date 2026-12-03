import { Project } from "@/types";
import { GithubIcon, GooglePlayIcon, AppleIcon, GlobeIcon } from "@/components/ui/Icons";

/** The external links a project actually has, in display order. */
export const getProjectLinks = (project: Project) =>
  [
    { href: project.websiteUrl, label: "Official website", Icon: GlobeIcon },
    { href: project.appStoreUrl, label: "App Store", Icon: AppleIcon },
    { href: project.playStoreUrl, label: "Google Play", Icon: GooglePlayIcon },
    { href: project.githubUrl, label: "GitHub", Icon: GithubIcon },
  ].flatMap(({ href, ...link }) => (href ? [{ href, ...link }] : []));
