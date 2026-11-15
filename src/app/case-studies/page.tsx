// I'll create a simplified version that builds correctly
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, FolderOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "IT Case Studies | W1IT Solutions - Bellevue IT Managed Services",
  description: "Detailed case studies showcasing real-world IT solutions for businesses in transportation, finance, and enterprise sectors.",
  keywords: "IT case studies, technical solutions, VMware, Veeam, backup solutions, Bellevue IT services, transportation IT, maritime systems",
};

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: "IT Governance and Standardizing Operations: A Practical Guide",
      slug: "it-governance-and-standardized-operations",
      excerpt: "What IT governance actually means for a growing business, the frameworks worth borrowing from, and a right-sized path to standardized operations without an enterprise budget.",
      category: "IT Operations",
      industry: "W1IT (Internal)",
      readTime: "9 min read",
      date: "Oct 22, 2026",
      image: "/images/brand/case-backup.png",
      tags: ["IT Governance", "Standardization", "Change Management", "ITIL"],
    },
    {
      title: "Asymmetric Traffic in a FortiGate Active-Active Cluster: The HA Setup That Fought Itself",
      slug: "fortigate-active-active-asymmetric-traffic-troubleshooting",
      excerpt: "A field lesson from early in a networking career: an active-active FortiGate cluster showed healthy HA status the entire time while quietly resetting live sessions, because the upstream network and the cluster were load-balancing the same traffic two different ways.",
      category: "Networking",
      industry: "Lessons From the Field",
      readTime: "8 min read",
      date: "Oct 15, 2026",
      image: "/images/brand/hero-graphic.webp",
      tags: ["FortiGate", "High Availability", "FGCP", "Asymmetric Routing", "Troubleshooting"],
    },
    {
      title: "Building an In-House Private AI Assistant: Why We Run Our Own Models Instead of the Cloud",
      slug: "building-in-house-private-ai-assistant",
      excerpt: "We handle the same kind of sensitive data our clients trust us with - credentials, network details, incident notes - so we built our own on-prem AI assistant instead of using a commercial cloud tool. Two open-weight models, 53 skills, zero data ever sent off our own hardware.",
      category: "Internal Tooling",
      industry: "W1IT (Internal)",
      readTime: "9 min read",
      date: "Oct 12, 2026",
      image: "/images/brand/hero-graphic.webp",
      tags: ["On-Prem AI", "Local LLM", "Data Confidentiality", "Self-Hosted", "Internal Tooling"],
    },
    {
      title: "Building a Unified, AI-Assisted NOC: From Six Disconnected Tools to One Dashboard",
      slug: "ai-noc-unified-security-monitoring",
      excerpt: "Firewall analytics, infrastructure monitoring, SNMP, an EDR platform, an MDM platform, and a cloud identity suite were all deployed but never talked to each other. We correlated all six into a Linux SIEM and added a local LLM on an on-prem NAS+GPU for AI-assisted threat triage - entirely on-premises.",
      category: "Security",
      industry: "Corporate",
      readTime: "11 min read",
      date: "Oct 12, 2026",
      image: "/images/brand/hero-graphic.webp",
      tags: ["NOC Modernization", "SIEM", "EDR", "Infrastructure Monitoring", "Local LLM", "Defense in Depth"],
    },
    {
      title: "FortiGate FortiBleed Response: Why This Wasn't a Patch Problem",
      slug: "fortigate-fortibleed-incident-response",
      excerpt: "FortiBleed wasn't a patchable CVE - it was a credential attack against exposed FortiGate admin and SSL-VPN logins. How we rotated every credential, enforced MFA, and rebuilt monitoring around FortiAnalyzer, a SIEM, and infrastructure monitoring.",
      category: "Security",
      industry: "Professional Services",
      readTime: "10 min read",
      date: "Oct 12, 2026",
      image: "/images/brand/hero-graphic.webp",
      tags: ["FortiGate", "FortiBleed", "Credential Security", "MFA", "SIEM", "Network Monitoring"],
    },
    {
      title: "VMware to Hyper-V Migration: Escaping a 3x Licensing Renewal",
      slug: "vmware-to-hyperv-migration",
      excerpt: "A 3x VMware renewal quote gave this distribution company 90 days to decide. We migrated all 40 production VMs to Hyper-V in six weeks - 60% lower costs, zero data loss.",
      category: "Virtualization",
      industry: "Wholesale & Logistics",
      readTime: "9 min read",
      date: "Jul 20, 2026",
      image: "/images/brand/case-backup.png",
      tags: ["VMware", "Hyper-V", "Migration", "Cost Optimization", "Licensing"],
    },
    {
      title: "VMware & Veeam Backup Modernization for European Ferry Company",
      slug: "ferry-company-backup-modernization",
      excerpt: "How we transformed critical backup infrastructure for a major European ferry operator, reducing complexity by 40% and eliminating snapshot failures across maritime systems.",
      category: "Backup & Disaster Recovery",
      industry: "Transportation & Logistics",
      readTime: "10 min read",
      date: "Mar 15, 2026",
      image: "/images/brand/case-backup.png",
      tags: ["VMware", "Veeam", "Maritime Systems", "High-I/O", "Snapshot Governance"],
    },
    {
      title: "How a Missing Daily IT Checklist Led to a Full Outage — and How Rapid Recovery Saved the Business",
      slug: "missing-it-checklist-outage-recovery",
      excerpt: "Learn how a professional services firm experienced a complete outage due to missing IT checklists, and how structured recovery procedures restored operations within hours.",
      category: "IT Operations",
      industry: "Professional Services",
      readTime: "8 min read",
      date: "Dec 26, 2024",
      image: "/images/brand/case-backup.png",
      tags: ["Checklists", "Incident Response", "Documentation", "Recovery"],
    },
    {
      title: "Transforming Fragmented IT into Standardized Infrastructure",
      slug: "fragmented-it-standardized-infrastructure",
      excerpt: "How we transformed a mid-sized corporate client's fragmented IT environment into a documented, standardized, and automated infrastructure with centralized management.",
      category: "Infrastructure",
      industry: "Corporate",
      readTime: "7 min read",
      date: "Dec 26, 2024",
      image: "/images/brand/hero-graphic.webp",
      tags: ["Standardization", "Automation", "Documentation", "Centralized Management"],
    },
    {
      title: "Top 5 IT Mistakes Small Businesses Make — Case Study Analysis",
      slug: "top-it-mistakes-small-businesses",
      excerpt: "Analysis of common IT pitfalls across multiple small business clients, with real-world examples and proven strategies to protect technology investments.",
      category: "Best Practices",
      industry: "Small Business",
      readTime: "6 min read",
      date: "Dec 8, 2024",
      image: "/images/brand/founder-story.svg",
      tags: ["Small Business", "IT Strategy", "Risk Management", "Cost Optimization"],
    },
    {
      title: "Why Your Business Needs IT Documentation — Client Implementation Case Study",
      slug: "why-businesses-need-it-documentation",
      excerpt: "Case study showing how proper IT documentation saved multiple businesses during crises and streamlined daily operations through standardized procedures.",
      category: "Best Practices",
      industry: "Multiple Industries",
      readTime: "5 min read",
      date: "Dec 5, 2024",
      image: "/images/brand/about-mission.svg",
      tags: ["Documentation", "Standardization", "Crisis Management", "Operational Efficiency"],
    },
    {
      title: "Choosing the Right IT Support Model — Client Success Stories",
      slug: "choosing-it-support-model",
      excerpt: "Case studies comparing break‑fix, managed services, and co‑managed IT models with real client examples showing which approach aligned best with business goals.",
      category: "Business IT",
      industry: "Various Sectors",
      readTime: "7 min read",
      date: "Dec 1, 2024",
      image: "/images/brand/hero.svg",
      tags: ["IT Support Models", "Managed Services", "Business Alignment", "Cost Analysis"],
    },
    {
      title: "Bilingual IT Documentation Implementation for Global Trade Company",
      slug: "bilingual-documentation-global-trade",
      excerpt: "Case study: How we created bilingual IT documentation for a global trade company, improving cross‑team collaboration and reducing miscommunication by 60%.",
      category: "Technical Writing",
      industry: "International Trade",
      readTime: "5 min read",
      date: "Nov 28, 2024",
      image: "/images/brand/case-backup.png",
      tags: ["Bilingual Documentation", "Global Teams", "Communication", "Standardization"],
    },
    {
      title: "Network Security Implementation for Remote Teams — Seattle Business Case Study",
      slug: "network-security-remote-teams",
      excerpt: "Case study showing practical security measures implemented for businesses with remote/hybrid teams, protecting data while maintaining productivity.",
      category: "Security",
      industry: "Professional Services",
      readTime: "8 min read",
      date: "Nov 25, 2024",
      image: "/images/brand/hero-graphic.webp",
      tags: ["Network Security", "Remote Work", "Data Protection", "Compliance"],
    },
    {
      title: "Wi‑Fi Infrastructure Optimization — Seattle Apartment & Small Office Case Studies",
      slug: "wifi-setup-guide-seattle",
      excerpt: "Case studies showing step‑by‑step Wi‑Fi optimization in Seattle's dense urban environment, with measurable performance improvements for various clients.",
      category: "Networking",
      industry: "Real Estate & Small Business",
      readTime: "6 min read",
      date: "Nov 20, 2024",
      image: "/images/brand/founder-story.svg",
      tags: ["Wi-Fi Optimization", "Network Performance", "Urban Environments", "Infrastructure"],
    },
  ];

  // Derived from caseStudies so these counts can never drift out of sync
  // with the actual list (a prior hand-maintained version silently fell
  // out of date every time a case study was added).
  const countBy = (key: "industry" | "category") => {
    const counts = new Map<string, number>();
    for (const study of caseStudies) {
      counts.set(study[key], (counts.get(study[key]) ?? 0) + 1);
    }
    return Array.from(counts, ([name, count]) => ({ name, count }));
  };

  const industries = countBy("industry");
  const categories = countBy("category");

  return (
    <div className="min-h-screen bg-surface-1">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              IT Case Studies & Technical Solutions
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Explore detailed technical implementations and real-world solutions
              for businesses across various industries.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-surface-0/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="font-semibold">{caseStudies.length}</span> Case Studies
              </div>
              <div className="bg-surface-0/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="font-semibold">{industries.length}</span> Industries
              </div>
              <div className="bg-surface-0/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="font-semibold">{categories.length}</span> Categories
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Filters & Sidebar */}
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Industries Filter */}
                <div className="bg-surface-0 rounded-xl shadow-sm border border-line p-6">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <FolderOpen className="w-5 h-5" />
                    Industries
                  </h2>
                  <ul className="space-y-2">
                    {industries.map((industry) => (
                      <li key={industry.name}>
                        <button className="flex justify-between items-center w-full text-left px-3 py-2 rounded-lg hover:bg-surface-1 transition">
                          <span>{industry.name}</span>
                          <span className="bg-surface-2 text-fg-muted text-xs px-2 py-1 rounded-full">
                            {industry.count}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Categories Filter */}
                <div className="bg-surface-0 rounded-xl shadow-sm border border-line p-6">
                  <h2 className="text-lg font-semibold mb-4">Categories</h2>
                  <ul className="space-y-2">
                    {categories.map((category) => (
                      <li key={category.name}>
                        <button className="flex justify-between items-center w-full text-left px-3 py-2 rounded-lg hover:bg-surface-1 transition">
                          <span>{category.name}</span>
                          <span className="bg-surface-2 text-fg-muted text-xs px-2 py-1 rounded-full">
                            {category.count}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact CTA */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h2 className="text-lg font-semibold mb-3">Need Similar Solutions?</h2>
                  <p className="text-fg-muted mb-4 text-sm">
                    Our team specializes in custom IT solutions for businesses of all sizes.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    Schedule Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Case Studies Grid */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">All Case Studies</h2>
                <p className="text-fg-muted">
                  Detailed technical implementations with measurable business impact.
                </p>
              </div>

              <div className="space-y-8">
                {caseStudies.map((study) => (
                  <article
                    key={study.slug}
                    className="bg-surface-0 rounded-xl shadow-sm border border-line overflow-hidden hover:shadow-md transition"
                  >
                    <div className="md:flex">
                      {/* Image */}
                      <div className="md:w-1/3 relative h-64 md:h-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-blue-700/20" />
                        <div 
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: 'url(' + study.image + ')' }}
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {study.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="md:w-2/3 p-6">
                        <div className="flex flex-wrap items-center gap-4 text-sm text-fg-muted mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {study.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {study.readTime}
                          </div>
                          <div className="bg-surface-1 text-fg-muted px-3 py-1 rounded-full text-sm">
                            {study.industry}
                          </div>
                        </div>

                        <h3 className="text-2xl font-bold mb-3">
                          {study.title}
                        </h3>

                        <p className="text-fg-muted mb-4">
                          {study.excerpt}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {study.tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-surface-1 text-fg-muted px-3 py-1 rounded-full text-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <Link
                            href={`/case-studies/${study.slug}`}
                            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Read Full Case Study
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                          <span className="text-sm text-fg-muted">
                            Detailed technical analysis
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
