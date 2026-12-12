import { ecosystemDiagram, whitepaper, whitepaperHref } from "@/content/ecosystem-whitepaper";
import { playground, playgroundHref } from "@/content/playground";
import { nuvexaDb } from "@/content/nuvexadb";
import { nuvexaMq } from "@/content/nuvexamq";
import { uiKit, uiKitHref } from "@/content/uikit";
import { uiKitDocsBase } from "@/content/uikit-guide";
import type { PackageDoc } from "@/content/packages";
import { toolkitPath, type ToolkitDoc } from "@/content/toolkits";
import { apiLens, apiLensHref } from "@/content/apilens";
import { dotnetHref, dotnetTrack } from "@/content/dotnet";
import { nuvyn, nuvynHref } from "@/content/nuvyn";
import { workPath, type WorkItem } from "@/content/works";
import { nugetStatsPath } from "@/lib/nuget-stats";
import { openReposPath } from "@/lib/open-repos";
import { siteConfig } from "@/lib/site";
import { packageGithubPackagesUrl } from "@/lib/github-packages";

export function siteGraph() {
  const organizationId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;
  const founderId = `${siteConfig.url}/#founder`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        alternateName: ["Nuvyntra", "Nuvyntra Labs GitHub"],
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/brand/logo.svg`,
        image: `${siteConfig.url}/opengraph-image.png`,
        description: siteConfig.description,
        founder: { "@id": founderId },
        sameAs: [
          siteConfig.githubOrg,
          siteConfig.discord,
          siteConfig.linkedin,
          siteConfig.x,
          siteConfig.blogs,
          siteConfig.authorGithub,
          siteConfig.authorUrl,
          siteConfig.githubSponsors,
          siteConfig.buyMeACoffee,
        ],
      },
      {
        "@type": "Person",
        "@id": founderId,
        name: siteConfig.author,
        url: siteConfig.authorUrl,
        jobTitle: "Founder",
        worksFor: { "@id": organizationId },
        sameAs: [siteConfig.authorGithub, siteConfig.githubSponsors, siteConfig.buyMeACoffee],
      },
    ],
  };
}

export function packageJsonLd(pkg: PackageDoc) {
  const page = `${siteConfig.url}/packages/${pkg.slug}/`;
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: pkg.name,
      alternateName: pkg.title,
      description: pkg.description,
      url: page,
      applicationCategory: "DeveloperApplication",
      operatingSystem:
        pkg.category === "shared-library"
          ? ".NET 8, .NET 9, .NET 10, .NET 11"
          : pkg.slug === "plugin-wpf-mvvmexpress" || pkg.slug === "plugin-winui-mvvmexpress"
          ? "Windows"
          : pkg.slug === "plugin-avalonia-mvvmexpress"
            ? "Windows, macOS, Linux"
            : pkg.slug === "plugin-uno-mvvmexpress"
              ? "Windows, Uno Platform"
              : pkg.slug === "plugin-maui-mvvmexpress" ||
                  pkg.slug === "plugin-maui-leak-analyser" ||
                  pkg.slug === "plugin-maui-httpforge" ||
                  pkg.slug === "plugin-maui-local-store"
                ? "Android, iOS, macOS (Mac Catalyst), Windows"
                : "Android, iOS",
      programmingLanguage: pkg.language ?? "C#",
      codeRepository: pkg.github,
      downloadUrl: packageGithubPackagesUrl(pkg) ?? pkg.nuget ?? pkg.github,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: pkg.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Products", path: "/packages/" },
      { name: pkg.name, path: `/packages/${pkg.slug}/` },
    ]),
  ];
}

export function packageGuideJsonLd(
  pkg: PackageDoc,
  kind: "docs" | "integration" | "comparison",
  title: string,
  description: string,
  articlePath?: string,
) {
  const path =
    articlePath ??
    (kind === "docs"
      ? pkg.guides?.technical
      : kind === "comparison"
        ? pkg.guides?.comparison
        : pkg.guides?.integration);
  const pagePath = path ?? `/packages/${pkg.slug}/${kind}/`;
  const label = kind === "docs" ? "Documentation" : kind === "comparison" ? "Comparison" : "Getting started";

  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${siteConfig.url}${pagePath}`,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: pkg.name,
        url: `${siteConfig.url}/packages/${pkg.slug}/`,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Products", path: "/packages/" },
      { name: pkg.name, path: `/packages/${pkg.slug}/` },
      { name: label, path: pagePath },
    ]),
  ];
}

export function nuvexaJsonLd() {
  const page = `${siteConfig.url}/nuvexadb/`;
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: nuvexaDb.name,
      alternateName: nuvexaDb.packageId,
      description: nuvexaDb.description,
      url: page,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux, Android, iOS",
      programmingLanguage: "C#",
      codeRepository: nuvexaDb.github,
      downloadUrl: nuvexaDb.releases,
      softwareVersion: nuvexaDb.version,
      license: "https://opensource.org/licenses/MIT",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: nuvexaDb.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: nuvexaDb.name, path: "/nuvexadb/" },
    ]),
  ];
}

export function nuvexaGuideJsonLd(
  title: string,
  description: string,
  articlePath: string,
  kind: "docs" | "integration",
) {
  const label = kind === "docs" ? "Documentation" : "Platform integration";
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${siteConfig.url}${articlePath}`,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: nuvexaDb.name,
        url: `${siteConfig.url}/nuvexadb/`,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: nuvexaDb.name, path: "/nuvexadb/" },
      { name: label, path: articlePath },
    ]),
  ];
}

export function nuvexaMqJsonLd() {
  const page = `${siteConfig.url}/nuvexamq/`;
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: nuvexaMq.name,
      description: nuvexaMq.description,
      url: page,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux",
      programmingLanguage: "C#",
      codeRepository: nuvexaMq.github,
      downloadUrl: nuvexaMq.releases,
      softwareVersion: nuvexaMq.version,
      license: "https://opensource.org/licenses/MIT",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: nuvexaMq.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: nuvexaMq.name, path: "/nuvexamq/" },
    ]),
  ];
}

export function nuvexaMqGuideJsonLd(title: string, description: string, articlePath: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${siteConfig.url}${articlePath}`,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: nuvexaMq.name,
        url: `${siteConfig.url}/nuvexamq/`,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: nuvexaMq.name, path: "/nuvexamq/" },
      { name: "Documentation", path: articlePath },
    ]),
  ];
}

export function playgroundJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: playground.title,
      description: playground.description,
      abstract: playground.abstract,
      url: `${siteConfig.url}${playgroundHref}`,
      codeRepository: playground.github,
      programmingLanguage: "C#",
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords:
        "Nuvyntra Labs, Lumina Playground, .NET MAUI, UIKit, MVVMExpress, HttpForge, NuvexaDB",
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Playground", path: playgroundHref },
    ]),
  ];
}

export function ecosystemWhitepaperJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: whitepaper.title,
      alternativeHeadline: whitepaper.subtitle,
      description: whitepaper.description,
      abstract: whitepaper.abstract,
      url: `${siteConfig.url}${whitepaperHref}`,
      image: `${siteConfig.url}${ecosystemDiagram.src}`,
      datePublished: "2026-09-15",
      author: {
        "@type": "Person",
        name: siteConfig.author,
        url: siteConfig.authorUrl,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: "Nuvyntra Labs .NET MAUI development ecosystem",
        url: `${siteConfig.url}/`,
      },
      keywords:
        "Nuvyntra Labs, .NET MAUI, UIKit, MVVMExpress, HttpForge, development ecosystem, white paper",
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "White paper", path: whitepaperHref },
    ]),
  ];
}

export function uiKitJsonLd() {
  const page = `${siteConfig.url}${uiKitHref}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: uiKit.title,
      alternateName: [uiKit.name, uiKit.packageId],
      description: uiKit.description,
      url: page,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Android, iOS, macOS (Mac Catalyst), Windows",
      programmingLanguage: "C#",
      codeRepository: uiKit.github,
      downloadUrl: uiKit.nuget,
      softwareVersion: uiKit.version,
      license: "https://opensource.org/licenses/MIT",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: uiKit.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: uiKit.name, path: uiKitHref },
    ]),
  ];
}

export function uiKitGuideJsonLd(title: string, description: string, articlePath: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${siteConfig.url}${articlePath}`,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: uiKit.title,
        url: `${siteConfig.url}${uiKitHref}`,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: uiKit.name, path: uiKitHref },
      { name: "Components", path: `${uiKitDocsBase}/` },
      ...(articlePath === `${uiKitDocsBase}/`
        ? []
        : [{ name: title, path: articlePath }]),
    ]),
  ];
}

export function nuvynJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: nuvyn.name,
      alternateName: nuvyn.title,
      description: nuvyn.description,
      abstract: nuvyn.abstract,
      url: `${siteConfig.url}${nuvynHref}`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux",
      programmingLanguage: nuvyn.language,
      codeRepository: nuvyn.github,
      downloadUrl: nuvyn.nuget,
      softwareVersion: nuvyn.version,
      license: "https://opensource.org/licenses/MIT",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: nuvyn.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Toolkits", path: "/toolkits/" },
      { name: nuvyn.name, path: nuvynHref },
    ]),
  ];
}

export function nuvynGuideJsonLd(
  title: string,
  description: string,
  articlePath: string,
  kind: "docs" | "guide",
) {
  const label = kind === "docs" ? "Technical documentation" : "User guide";
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${siteConfig.url}${articlePath}`,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: nuvyn.name,
        url: `${siteConfig.url}${nuvynHref}`,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: nuvyn.name, path: nuvynHref },
      { name: label, path: articlePath },
    ]),
  ];
}

export function dotnetTrackJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: dotnetTrack.title,
      description: dotnetTrack.description,
      url: `${siteConfig.url}${dotnetHref}`,
      isPartOf: `${siteConfig.url}/`,
      about: {
        "@type": "SoftwareSourceCode",
        name: "NETEssentials",
        codeRepository: dotnetTrack.hub,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: dotnetTrack.name, path: dotnetHref },
    ]),
  ];
}

export function apiLensJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: apiLens.name,
      alternateName: apiLens.packageId,
      description: apiLens.description,
      abstract: apiLens.abstract,
      url: `${siteConfig.url}${apiLensHref}`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux",
      programmingLanguage: "C#",
      codeRepository: apiLens.github,
      softwareVersion: apiLens.version,
      license: "https://opensource.org/licenses/MIT",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: apiLens.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: dotnetTrack.name, path: dotnetHref },
      { name: apiLens.name, path: apiLensHref },
    ]),
  ];
}

export function apiLensGuideJsonLd(title: string, description: string, articlePath: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url: `${siteConfig.url}${articlePath}`,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      about: {
        "@type": "SoftwareApplication",
        name: apiLens.name,
        url: `${siteConfig.url}${apiLensHref}`,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: dotnetTrack.name, path: dotnetHref },
      { name: apiLens.name, path: apiLensHref },
      { name: title, path: articlePath },
    ]),
  ];
}

export function openReposJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Nuvyntra Labs open issues and discussions",
      description:
        "Every public nuvyntralabs GitHub repository, with live open issues and open discussions.",
      url: `${siteConfig.url}${openReposPath}`,
      isPartOf: `${siteConfig.url}/`,
      about: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.githubOrg,
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Open issues and discussions", path: openReposPath },
    ]),
  ];
}

export function nugetStatsJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "Nuvyntra Labs NuGet download statistics",
      description:
        "Live nuget.org download counts for released Nuvyntra Labs packages, including each listed version.",
      url: `${siteConfig.url}${nugetStatsPath}`,
      creator: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      isBasedOn: [
        "https://www.nuget.org/profiles/niladri.1437",
        "https://azuresearch-usnc.nuget.org/query",
        "https://azuresearch-ussc.nuget.org/query",
      ],
      measurementTechnique:
        "Sum of nuget.org gallery package totals, ratcheted against Search Query Service replica counts so a stale index cannot lower the page total",
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "NuGet stats", path: nugetStatsPath },
    ]),
  ];
}

export function toolkitJsonLd(toolkit: ToolkitDoc) {
  const path = toolkitPath(toolkit);

  return [
    {
      "@context": "https://schema.org",
      "@type": ["SoftwareApplication", "SoftwareSourceCode"],
      name: toolkit.name,
      alternateName: toolkit.title,
      description: toolkit.description,
      url: `${siteConfig.url}${path}`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux",
      programmingLanguage: toolkit.language ?? "C#",
      codeRepository: toolkit.github,
      downloadUrl: toolkit.nuget ?? toolkit.github,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: toolkit.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Toolkits", path: "/toolkits/" },
      { name: toolkit.name, path },
    ]),
  ];
}

export function workJsonLd(work: WorkItem) {
  const path = workPath(work);
  const index =
    work.kind === "research"
      ? { name: "Research", path: "/research/" }
      : { name: "Proofs of concept", path: "/pocs/" };

  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: work.name,
      alternateName: work.title,
      description: work.description,
      url: `${siteConfig.url}${path}`,
      codeRepository: work.github,
      programmingLanguage: work.language ?? undefined,
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      keywords: work.tags.join(", "),
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      index,
      { name: work.title, path },
    ]),
  ];
}

function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
