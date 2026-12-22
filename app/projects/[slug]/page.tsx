
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Section = {
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
};

type Project = {
  name: string;
  description: string;
  tag: string;
  image: string | null;
  imageAlt: string;
  company: string;
  role: string;
  year: string;
  sections: Section[];
};

const projects: Record<string, Project> = {
  docbox: {
    name: "DocBox",
    description:
      "Rethinking document management in public digital services",
    tag: "DIGITAL DOCUMENT WALLET · PUBLIC SERVICES",
    image: null,
    imageAlt: "DocBox digital document wallet",
    company: "Instituto de Informática | Segurança Social",
    role: "UX/UI Designer",
    year: "2026",
    sections: [
      {
        title: "Context",
        subtitle: "Simplifying document management across public services",
        paragraphs: [
          "As part of Portugal's digital transformation initiatives, the Social Security system identified an opportunity to improve how citizens submit, access and reuse documents across different services.",
          "Despite the increasing availability of digital services, document management remained fragmented. Citizens were frequently required to submit the same documents across different processes, often without a clear understanding of where their information was stored or whether it could be reused.",
          "DocBox was introduced as a digital document wallet designed to centralise document management, support administrative processes and reduce repetitive submissions.",
          'The initiative followed the "once-only" principle, aiming to create a simpler, more consistent experience across the Social Security web portal and mobile application.',
        ],
      },
      {
        title: "The challenge",
        subtitle:
          "How might we reduce the burden of document submission while creating a more intuitive and reusable document experience?",
        paragraphs: [
          "The challenge extended beyond creating a document repository.",
          "Different services relied on their own document requirements, naming conventions and submission processes. This fragmentation introduced challenges for both citizens and the teams responsible for managing digital services.",
          "We needed to understand how documents were being requested, organised and reused before defining a solution that could work across multiple services.",
          "Our main objectives were to:",
        ],
        bullets: [
          "Reduce repetitive document submissions.",
          "Improve document organisation and discoverability.",
          "Simplify document upload and selection.",
          "Support document reuse across different administrative processes.",
          "Create a consistent experience across web and mobile.",
          "Consider accessibility, privacy and technical constraints from the outset.",
        ],
      },
      {
        title: "My role and responsibilities",
        paragraphs: [
          "I worked as a UX/UI Designer within the UX Lab, contributing to the discovery, definition and design of the initial DocBox experience.",
        ],
        bullets: [
          "Planning and conducting UX research.",
          "Analysing existing document submission processes.",
          "Conducting competitive benchmarking.",
          "Organising and synthesising research findings.",
          "Identifying user needs and opportunities.",
          "Defining information architecture and user flows.",
          "Designing interfaces and interactive prototypes.",
          "Collaborating with UX Research, UX Writing, Design Systems, accessibility and development teams.",
          "Presenting design proposals to stakeholders.",
          "Preparing design documentation and handoff materials.",
          "Supporting usability testing and subsequent design iterations.",
        ],
      },
      {
        title: "Discovery",
        subtitle: "Understanding the complexity behind document management",
        paragraphs: [
          "Before exploring solutions, we needed to understand how document management worked across the Social Security ecosystem.",
          "Our discovery combined different research methods to investigate existing processes, user needs and opportunities for improvement.",
        ],
        subsections: [
          {
            title: "1. Analysing the existing experience",
            paragraphs: [
              "We reviewed document submission flows across different Social Security services, identifying inconsistencies in how documents were requested and managed.",
              "These findings highlighted that the problem was not simply about storing documents. It was also about making information easier to identify, retrieve and reuse.",
            ],
            bullets: [
              "Similar documents requested under different names.",
              "Repeated submissions across administrative processes.",
              "Inconsistent document classification.",
              "Limited visibility into previously submitted documents.",
              "Different document management behaviours across services.",
            ],
          },
          {
            title: "2. Understanding users and internal processes",
            paragraphs: [
              "We conducted research involving stakeholders, analysts, employees and citizens to better understand document management from different perspectives.",
              "This helped us identify opportunities that addressed both the citizen experience and the complexity of existing administrative processes.",
            ],
            bullets: [
              "How citizens organise and retrieve personal documents.",
              "Which documents are most frequently requested.",
              "How employees manage document requirements.",
              "What creates friction during document submission.",
              "What users expect from a digital document wallet.",
            ],
          },
          {
            title: "3. Benchmarking digital document wallets",
            paragraphs: [
              "We analysed international digital government experiences to understand how other countries approach document storage, access and reuse.",
              "The benchmark included examples from countries such as Denmark, Estonia and the United Kingdom.",
              "These references helped inform the principles behind the proposed experience.",
            ],
            bullets: [
              "Digital identity and document wallets.",
              "Document organisation and accessibility.",
              "Data privacy and user trust.",
              "Interoperability between public services.",
              "Reducing unnecessary administrative interactions.",
            ],
          },
        ],
      },
      {
        title: "Key insights",
        subtitle: "Moving from document storage to document reuse",
        paragraphs: [
          "Our research highlighted several opportunities.",
        ],
        subsections: [
          {
            title: "1. Reuse should be central to the experience",
            paragraphs: [
              "A document wallet becomes more valuable when citizens can reuse previously submitted documents rather than repeatedly uploading them.",
            ],
          },
          {
            title: "2. Clear organisation improves discoverability",
            paragraphs: [
              "Documents need recognisable categories and consistent naming conventions to help users find what they need.",
            ],
          },
          {
            title: "3. Document management should be integrated into existing journeys",
            paragraphs: [
              "Users should be able to access relevant documents while completing a request, without having to interrupt their journey.",
            ],
          },
          {
            title: "4. Trust and transparency are essential",
            paragraphs: [
              "Citizens need to understand what happens to their documents, how they are managed and when they can be reused.",
            ],
          },
          {
            title: "5. The solution needs to work across multiple services",
            paragraphs: [
              "A consistent experience requires shared interaction patterns while accommodating different document types and business requirements.",
            ],
          },
        ],
      },
      {
        title: "Solution",
        subtitle: "Designing a connected document management experience",
        paragraphs: [
          "Based on the research findings, we developed an initial proposal focused on simplifying document management and making reuse part of the user journey.",
          "The solution was structured around three main areas.",
        ],
        subsections: [
          {
            title: "1. A centralised document wallet",
            paragraphs: [
              "We designed a dedicated area where citizens could access and manage their documents.",
              "Documents could also be organised into thematic categories, supporting easier navigation and retrieval.",
              "The experience considered actions such as searching, viewing, renaming, replacing and deleting documents, depending on their status and applicable business rules.",
            ],
            bullets: [
              "My documents",
              "Other documents",
              "Documents issued by Social Security",
            ],
          },
          {
            title: "2. Reusing documents during administrative processes",
            paragraphs: [
              "We explored how the document wallet could be integrated into existing submission journeys.",
              "Instead of requiring users to upload a new file every time, the proposed experience introduced the possibility of selecting a previously stored document.",
              "We also explored document suggestions, previews and selection feedback to help users identify the correct document before submitting it.",
            ],
            bullets: [
              "Selecting an existing document.",
              "Uploading a new document.",
            ],
          },
          {
            title: "3. A consistent experience across web and mobile",
            paragraphs: [
              "The solution considered both the Social Security web portal and mobile application.",
              "We worked with Design Systems, accessibility and development teams to explore reusable interaction patterns and address technical constraints.",
            ],
            bullets: [
              "Consistent document management interactions.",
              "Accessible navigation and keyboard behaviour.",
              "Clear selection states and feedback.",
              "Document preview limitations.",
              "Consistent terminology and interface content.",
            ],
          },
        ],
      },
      {
        title: "Validation and iteration",
        subtitle: "Refining the experience through collaboration and usability testing",
        paragraphs: [
          "Following the initial proposal, the project progressed into validation and implementation planning.",
          "I supported the transition between the UX Lab and the project team, sharing the research findings, design rationale, prototypes and documentation.",
          "The subsequent work included usability testing and discussions around document categorisation, terminology, upload flows and the relationship between the wallet and existing administrative processes.",
          "These activities helped identify further opportunities to refine the experience and prioritise improvements.",
        ],
      },
      {
        title: "Outcomes",
        subtitle: "Establishing the foundation for a more connected document experience",
        paragraphs: [
          "The project delivered an evidence-informed design foundation for the DocBox initiative.",
          "Key contributions included:",
        ],
        bullets: [
          "A consolidated understanding of document management challenges across services.",
          "A structured analysis of frequently requested and reusable documents.",
          "An initial information architecture for the document wallet.",
          "User flows for document management and reuse.",
          "Interface designs and interactive prototypes for web and mobile.",
          "Design documentation to support subsequent development.",
          "Research findings and recommendations to inform future iterations.",
        ],
        subsections: [
          {
            title: "A foundation for future integration",
            paragraphs: [
              "The project also established a foundation for progressively integrating document reuse into existing Social Security services.",
            ],
          },
        ],
      },
      {
        title: "Reflections",
        subtitle: "Designing for complexity without transferring it to users",
        paragraphs: [
          "One of the main challenges was balancing a simple citizen experience with the complexity of existing systems, document classifications and business rules.",
          "The project reinforced the importance of understanding the wider service ecosystem before designing individual interfaces.",
          "It also highlighted how research, cross-functional collaboration and iterative validation can help transform a complex administrative problem into a clearer and more coherent digital experience.",
          "Rather than treating document management as an isolated feature, DocBox demonstrated the value of designing connected experiences that support users across multiple services.",
        ],
      },
    ],
  },

  charted: {
    name: "Charted",
    description: "Bringing flow and clarity to financial automation",
    tag: "NEW BRAND, NEW CATEGORY POSITION",
    image: "/projects/charted.jpg",
    imageAlt: "Charted financial automation",
    company: "Charted",
    role: "Product Designer",
    year: "—",
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "Charted focuses on financial automation and the experience of making complex workflows easier to understand.",
          "The project explores the role of product design in communicating a new product category and creating a more intuitive experience.",
        ],
      },
      {
        title: "Challenge",
        paragraphs: [
          "Financial workflows can involve complex information and decisions. The challenge is to make the product understandable while helping users navigate their tasks with confidence.",
        ],
      },
      {
        title: "Approach",
        subsections: [
          {
            title: "Bringing clarity to complexity",
            paragraphs: [
              "Explore how information architecture, interaction design, and visual hierarchy can make financial workflows easier to navigate.",
            ],
          },
          {
            title: "Connecting product and positioning",
            paragraphs: [
              "Consider how the product experience communicates its value and supports a coherent new category position.",
            ],
          },
        ],
      },
      {
        title: "Outcome",
        paragraphs: [
          "The project aims to create a clearer experience for financial automation while supporting the product's positioning.",
          "Specific design contributions and results can be added once confirmed.",
        ],
      },
    ],
  },

  solvd: {
    name: "Solvd",
    description:
      "Making AI tangible for enterprises navigating transformation",
    tag: "PARTNERS SINCE 2024",
    image: "/projects/solvd.jpg",
    imageAlt: "Solvd AI enterprise transformation",
    company: "Solvd",
    role: "Product Designer",
    year: "2024–",
    sections: [
      {
        title: "Overview",
        paragraphs: [
          "Solvd works in the context of enterprise transformation and artificial intelligence.",
          "The design challenge is to help make complex technology and its potential applications easier to understand through product experiences.",
        ],
      },
      {
        title: "Challenge",
        paragraphs: [
          "Enterprise AI can be difficult to translate into clear, useful experiences. Users need to understand how technology fits into their work and where it can provide value.",
        ],
      },
      {
        title: "Approach",
        subsections: [
          {
            title: "Making technology understandable",
            paragraphs: [
              "Explore how complex concepts and workflows can be translated into clearer product interactions.",
            ],
          },
          {
            title: "Designing for enterprise needs",
            paragraphs: [
              "Consider user goals, business context, and the practical requirements of integrating AI into existing ways of working.",
            ],
          },
        ],
      },
      {
        title: "Outcome",
        paragraphs: [
          "The project focuses on making AI experiences more tangible and understandable for enterprise users.",
          "Specific contributions and measurable outcomes can be added once confirmed.",
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(projects, slug)) {
    notFound();
  }

  const project = projects[slug];

  return (
    <article className="space-y-16">
      <Link
        href="/"
        className="text-sm text-foreground/60 transition-opacity hover:opacity-60"
      >
        ← Back to projects
      </Link>

      <header className="space-y-8">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
            Selected work
          </p>

          <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
            {project.name}
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-foreground/70 sm:text-xl">
            {project.description}
          </p>

          <p className="inline-block bg-foreground/5 px-3 py-2 font-mono text-xs tracking-wide text-foreground/70">
            {project.tag}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 border-y border-foreground/10 py-6 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-foreground/50">
              Company
            </p>
            <p className="mt-2 text-sm">{project.company}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-foreground/50">
              Role
            </p>
            <p className="mt-2 text-sm">{project.role}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-foreground/50">
              Year
            </p>
            <p className="mt-2 text-sm">{project.year}</p>
          </div>
        </div>
      </header>

      {project.image && (
        <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-foreground/5">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1024px"
            className="object-cover"
          />
        </figure>
      )}

      <div className="mx-auto max-w-3xl space-y-16">
        {project.sections.map((section, index) => (
          <section key={section.title} className="space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">
              {String(index + 1).padStart(2, "0")} — {section.title}
            </p>

            <h2 className="text-3xl font-medium tracking-tight">
              {section.title}
            </h2>

            {section.subtitle && (
              <h3 className="text-xl font-medium text-foreground/80">
                {section.subtitle}
              </h3>
            )}

            {section.paragraphs?.map((paragraph, paragraphIndex) => (
              <p
                key={paragraphIndex}
                className="text-base leading-8 text-foreground/70"
              >
                {paragraph}
              </p>
            ))}

            {section.bullets && (
              <ul className="list-disc space-y-3 pl-6 text-base leading-8 text-foreground/70">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}

            {section.subsections?.map((subsection) => (
              <div key={subsection.title} className="space-y-3 pt-5">
                <h3 className="text-xl font-medium">{subsection.title}</h3>

                {subsection.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="text-base leading-8 text-foreground/70"
                  >
                    {paragraph}
                  </p>
                ))}

                {subsection.bullets && (
                  <ul className="list-disc space-y-3 pl-6 text-base leading-8 text-foreground/70">
                    {subsection.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}
      </div>

      <footer className="border-t border-foreground/10 pt-8">
        <Link
          href="/"
          className="text-sm text-foreground/70 transition-opacity hover:opacity-60"
        >
          ← Back to all projects
        </Link>
      </footer>
    </article>
  );
}

