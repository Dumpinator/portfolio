import { lazy, Suspense, useEffect, useRef, useState } from "react";
import ProjectItem from "./folder/Folder";
import { gsap } from "gsap";
import SplitText from "./animations/SplitText.tsx";
import FuzzyText from "./animations/FuzzyText.tsx";
import DecryptedText from "./animations/DecryptedText.tsx";
import StatCounter from "./StatCounter.tsx";
import profilImage from "/profil.jpg";
import "./App.css";
import SocialIcons from "./socialIcons/SocialIcons.tsx";
import { useIsMobile } from "../hooks/useIsMobile";
const ParticleBackground = lazy(
  () => import("./particulesBackground/ParticleBackground.tsx"),
);

const profileSummary = [
  "I'm a product-minded full-stack engineer with 5+ years of experience building web applications with TypeScript, React and Node.js.",
  "With a background in UX/UI design, I care as much about what I build as how I build it: understanding user needs, simplifying complex workflows and reducing friction.",
  "My experience combines enterprise software engineering with the autonomy and ownership of building SaaS products from scratch.",
  "For over a year, I've integrated AI agents into my daily engineering workflow, accelerating development while maintaining technical ownership, architectural consistency, security and code quality.",
  "I enjoy building useful products, iterating quickly and making technical decisions that hold up over time.",
];

const skillGroups = [
  { title: "Frontend", lines: ["TypeScript · React", "Tailwind · Radix UI"] },
  { title: "Backend", lines: ["Node.js · Express · Hono", "REST · GraphQL"] },
  { title: "Databases", lines: ["PostgreSQL · SQLite", "MongoDB · Redis"] },
  {
    title: "AI Engineering",
    lines: ["Context Engineering", "Agentic Workflows", "Code Review · Testing"],
  },
  {
    title: "Product",
    lines: ["UX/UI · User Flows", "Product Thinking", "Rapid Iteration"],
  },
  {
    title: "Software Engineering",
    lines: ["Modular Architecture", "Security · CI/CD", "SaaS Architecture"],
  },
];

const projects = [
  {
    id: 1,
    title: ["Curcuma"],
    date: "Juil 2025 - Dec 2025",
    duration: "6 mois",
    company: "Startup",
    info: "Centralizes your talent, optimizes your matching, and accelerates your placements.",
    stack: ["React", "TypeScript", "Bun", "SQLite", "Tailwind", "Nginx"],
    link: "https://beta.curcuma.ovh/",
    highlights: [
      "Designed and built the full product from scratch, solo",
      "Built a REST API with Bun + Hono and a SQLite database",
      "Deployed on a VPS with Nginx, SSL and automated backups",
      "Implemented matching algorithm between candidates and job offers",
    ],
  },
  {
    id: 2,
    title: ["FASST"],
    date: "Oct 2024 - Mars 2025",
    duration: "6 mois",
    company: "Capgemini",
    info: "Sales path and Dashboard for AMUNDI distributors",
    stack: [
      "React",
      "Node",
      "GraphQL",
      "Ramda",
      "Tailwind",
      "Radix-UI",
      "GitLab",
    ],
    link: "https://fasst.io/",
    highlights: [
      "Lead frontend development for a major financial client (AMUNDI)",
      "Built complex GraphQL data flows with Ramda for functional transformations",
      "Focused on accessibility and performance optimizations with Radix-UI and custom hooks",
      "Building a sales path and dashboard used by distributors",
    ],
  },
  {
    id: 3,
    title: ["PATHFINDER"],
    date: "Jun - Nov 2024",
    duration: "6 mois",
    company: "BNP Paribas",
    info: "Graph Visualization Tool for BNP Paribas",
    stack: [
      "React",
      "React Router",
      "D3.JS",
      "TypeScript",
      "Vite",
      "Zustand",
      "GitLab",
    ],
    link: "",
    highlights: [
      "Built an interactive graph visualization tool used by BNP Paribas analysts",
      "Integrated D3.js for dynamic force-directed graph rendering",
      "Managed complex client-side state with Zustand",
      "Migrated the project from CRA to Vite + React v19, added TypeScript and good development practices",
    ],
  },
  {
    id: 4,
    title: ["LOAD AO"],
    date: "Oct 2023 - Fev 2025",
    duration: "1 an 5 mois",
    company: "Sogeti",
    info: "Tool Managment for Sogeti",
    stack: [
      "React",
      "TypeScript",
      "MUI",
      "TanStack",
      "Puppeteer",
      "Node",
      "AzureDevOps",
    ],
    link: "",
    highlights: [
      "Built an internal tool to mesure and optimize the time spent by consultants on AO (Appel d'Offres) processes",
      "Developed a Node.js scraping pipeline with Puppeteer",
      "Integrated TanStack Query for server state management",
      "Deployed and maintained via Azure DevOps CI/CD pipeline",
    ],
  },
  {
    id: 5,
    title: ["ABLA"],
    date: " Mar 2023 - Dec 2024",
    duration: "1 an 10 mois",
    company: "Startup",
    info: "AI transcription for UX Repository",
    stack: ["React", "React-DnD", "Chart.JS", "Chakra-UI", "GitHub"],
    link: "",
    highlights: [
      "Built a UX research repository with AI-powered transcription",
      "Implemented drag-and-drop interview organization with React-DnD",
      "Created data visualization dashboards with Chart.js",
      "Integrated a third-party AI transcription API and structured the output",
      "Migrated the codebase to Vite and added TypeScript for better maintainability",
    ],
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const [showFocusIndicator, setShowFocusIndicator] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const focusIndicatorRef = useRef(null);
  const isMobile = useIsMobile();
  const initialScrollComplete = useRef(false);
  const scrollLockRef = useRef(false);
  const activeProjectIdRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<number | null>(null);

  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
  }, [darkMode]);

  useEffect(() => {
    const updateActiveProject = () => {
      scrollFrameRef.current = null;
      if (!scrollContainerRef.current || scrollLockRef.current) return;

      const containerRect = scrollContainerRef.current?.getBoundingClientRect();
      if (!containerRect) return;
      const containerCenter = containerRect.top + containerRect.height / 2;

      let closestId: number | null = null;
      let closestDistance = Infinity;

      const projectElements =
        scrollContainerRef.current.querySelectorAll(".project-item");

      projectElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - containerCenter);
        const id = parseInt((element as HTMLElement).dataset.id || "0");

        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = id;
        }
      });

      if (closestId !== null && closestId !== activeProjectIdRef.current) {
        activeProjectIdRef.current = closestId;
        setActiveProjectId(closestId);
        scrollLockRef.current = true;
        setTimeout(() => {
          scrollLockRef.current = false;
        }, 400);
      }
    };

    const handleScroll = () => {
      if (scrollFrameRef.current !== null) return;
      scrollFrameRef.current = requestAnimationFrame(updateActiveProject);
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll, {
        passive: true,
      });
      updateActiveProject();
      setTimeout(updateActiveProject, 500);
    }

    return () => {
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  useEffect(() => {
    if (
      !initialScrollComplete.current &&
      scrollContainerRef.current &&
      !isMobile
    ) {
      setTimeout(() => {
        const fasstProject = document.querySelector(
          '.project-item[data-id="1"]',
        );

        if (fasstProject) {
          const containerRect =
            scrollContainerRef.current?.getBoundingClientRect();
          if (!containerRect) return;
          const elementRect = fasstProject.getBoundingClientRect();

          const scrollTop =
            (scrollContainerRef.current?.scrollTop || 0) +
            elementRect.top -
            containerRect.top -
            containerRect.height / 2 +
            elementRect.height / 2;

          gsap.to(scrollContainerRef.current, {
            scrollTop: scrollTop,
            duration: 1,
            ease: "power2.out",
            onComplete: () => {
              initialScrollComplete.current = true;
              setActiveProjectId(1);
              setShowFocusIndicator(true);
              setTimeout(() => {
                setShowFocusIndicator(false);
              }, 1000);
            },
          });
        }
      }, 300);
    }
  }, [isMobile]);

  const scrollToProject = (id: number) => {
    if (isMobile) {
      setActiveProjectId(id);
      return;
    }

    const element = document.querySelector(`.project-item[data-id="${id}"]`);
    if (element && scrollContainerRef.current) {
      const containerRect = scrollContainerRef.current.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();

      const scrollTop =
        scrollContainerRef.current.scrollTop +
        elementRect.top -
        containerRect.top -
        containerRect.height / 2 +
        elementRect.height / 2;

      scrollContainerRef.current.scrollTo({
        top: scrollTop,
        behavior: "smooth",
      });

      setTimeout(() => {
        setActiveProjectId(id);
        setShowFocusIndicator(true);
        setTimeout(() => {
          setShowFocusIndicator(false);
        }, 1000);
      }, 500);
    }
  };

  return (
    <div
      className={`flex flex-col md:flex-row min-h-screen w-full md:h-screen md:overflow-hidden ${darkMode ? "dark-theme" : "light-theme"}`}
    >
      <section
        aria-label="Profile"
        tabIndex={isMobile ? undefined : 0}
        className="profile-panel w-full min-w-0 md:w-1/2 md:overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent)"
      >
        <div className="@container flex min-h-full flex-col justify-center w-full max-w-xl mx-auto px-4 sm:px-6 py-6 md:pb-16 gap-3">
          <div className="flex flex-col items-center gap-4 @min-[28rem]:flex-row">
            <div className="flex shrink-0 flex-col items-center">
              <div
                className="rounded-full overflow-hidden w-28 h-28 border-2 shadow-lg"
                style={{ borderColor: "var(--img-border)" }}
              >
                <img
                  src={profilImage}
                  srcSet={`${profilImage} 2x`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  decoding="async"
                  alt="Jonathan de BOISVILLIERS"
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              </div>
              <div className="w-full flex items-center justify-center mt-2">
                <SocialIcons />
              </div>
            </div>

            <div className="flex min-w-0 max-w-full flex-col gap-2 text-center @min-[28rem]:text-left">
              <div className="@min-[28rem]:pl-2.5">
                <h1 className="text-2xl font-bold tracking-tighter">
                  <SplitText
                    text="JONATHAN"
                    delay={100}
                    animationFrom={{
                      opacity: 0,
                      transform: "translate3d(0,50px,0)",
                    }}
                    animationTo={{
                      opacity: 1,
                      transform: "translate3d(0,0,0)",
                    }}
                    easing={gsap.parseEase("easeOutCubic")}
                    threshold={0.2}
                    rootMargin="-50px"
                    className="text-accent"
                  />
                </h1>
                <h1 className="text-2xl font-bold tracking-tighter">
                  <SplitText
                    text="DE BOISVILLIERS"
                    delay={200}
                    animationFrom={{
                      opacity: 0,
                      transform: "translate3d(0,50px,0)",
                    }}
                    animationTo={{
                      opacity: 1,
                      transform: "translate3d(0,0,0)",
                    }}
                    easing={gsap.parseEase("easeOutCubic")}
                    threshold={0.2}
                    rootMargin="-50px"
                    className="text-accent"
                  />
                </h1>
              </div>

              <div className="flex flex-col gap-1">
                <h2 className="sr-only">Fullstack Engineer</h2>
                <p className="sr-only">TypeScript · React · Node.js</p>
                <div
                  aria-hidden="true"
                  className="flex flex-col items-center gap-1 @min-[28rem]:items-start [&>canvas]:max-w-full [&>canvas]:h-auto"
                >
                  <FuzzyText baseIntensity={0.1} fontSize="1.8rem">
                    FULLSTACK ENGINEER
                  </FuzzyText>
                  <FuzzyText baseIntensity={0.1} fontSize="1rem" color="white">
                    TYPESCRIPT · REACT · NODE.JS
                  </FuzzyText>
                </div>
                <p className="text-sm @min-[28rem]:pl-2.5">
                  Product-minded · AI-augmented
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-base/5.5 text-(--text)">
            {profileSummary.map((paragraph) => (
              <p key={paragraph} className="font-mono">
                <span className="sr-only">{paragraph}</span>
                <span aria-hidden="true">
                  <DecryptedText
                    text={paragraph}
                    duration={2000}
                    direction="left-to-right"
                  />
                </span>
              </p>
            ))}
          </div>

          <section
            aria-label="Skills"
            className="grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-2 text-sm/4.5"
          >
            {skillGroups.map(({ title, lines }) => (
              <div key={title} className="min-w-0">
                <h3 className="text-xs font-semibold mb-1 tracking-widest uppercase text-(--accent-muted)">
                  {title}
                </h3>
                <ul className="font-mono">
                  {lines.map((line) => (
                    <li key={line}>
                      <span className="sr-only">{line}</span>
                      <span aria-hidden="true">
                        <DecryptedText
                          text={line}
                          duration={2500}
                          direction="left-to-right"
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <div className="flex w-full gap-4">
            <StatCounter
              target={5}
              suffix="+"
              label="Years of experience"
              decryptDelay={1500}
            />
            <StatCounter
              target={12}
              suffix="+"
              label="Projects"
              decryptDelay={1900}
            />
            <StatCounter
              target={1}
              suffix="+"
              label="Years with AI"
              decryptDelay={2300}
            />
          </div>
        </div>
      </section>

      <div className="w-full md:w-1/2 relative md:h-screen">
        {isMobile ? (
          <div className="w-full py-8 px-4 mt-8 flex flex-col gap-12">
            {projects.map((project) => (
              <ProjectItem
                key={project.id}
                project={project}
                isActive={project.id === activeProjectId}
                onClick={() => setActiveProjectId(Number(project.id))}
              />
            ))}
          </div>
        ) : (
          <div className="w-full h-full flex flex-col relative">
            <div
              className="absolute top-0 left-0 w-full h-16 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, var(--bg), transparent)",
              }}
            ></div>

            {showFocusIndicator && (
              <div
                ref={focusIndicatorRef}
                className="absolute left-1/2 top-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full z-50 pointer-events-none animate-pulse"
                style={{
                  backgroundColor: "var(--focus-bg)",
                  boxShadow: `0 0 20px 10px var(--focus-glow)`,
                }}
              ></div>
            )}

            <div
              ref={scrollContainerRef}
              className="pt-2 h-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory"
              style={{
                scrollPaddingTop: "calc(50vh - 100px)",
                scrollPaddingBottom: "calc(50vh - 100px)",
              }}
            >
              <div className="h-[30vh]"></div>

              {projects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  isActive={project.id === activeProjectId}
                  onClick={() => scrollToProject(Number(project.id))}
                />
              ))}

              <div className="h-[30vh]"></div>
            </div>

            <div
              className="absolute bottom-0 left-0 w-full h-16 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(to top, var(--bg), transparent)",
              }}
            ></div>
          </div>
        )}
      </div>

      <div className="w-full shrink-0 px-4 pb-8 mt-8 text-xs opacity-60 z-20 md:fixed md:w-auto md:p-0 md:m-0 md:bottom-8 md:left-8">
        © Jonathan
        <br />
        de BOISVILLIERS
      </div>

      <div
        className="flex flex-col items-end fixed z-50
                  right-1 bottom-3 gap-5
                  scale-[0.70] origin-bottom-right
                  opacity-80

                  sm:right-2 sm:bottom-4 sm:gap-5 sm:scale-[0.82]

                  md:right-8 md:bottom-8 md:gap-6 md:scale-100 md:opacity-100"
      >
        <div
          className={`flex flex-col items-center cursor-pointer ${darkMode ? "opacity-100" : "opacity-40"
            }`}
          onClick={() => setDarkMode(true)}
        >
          {"CYBER".split("").map((letter, index) => (
            <div
              key={`cyber-${index}`}
              className="
          w-5
          flex
          justify-center
          items-center
          my-[1px]
          md:my-1
          hover:scale-110
          transition-transform
        "
            >
              <FuzzyText
                baseIntensity={0}
                hoverIntensity={0.25}
                fontSize="1rem"
                enableHover={true}
              >
                {letter}
              </FuzzyText>
            </div>
          ))}
        </div>

        <div
          className={`flex flex-col items-center cursor-pointer ${!darkMode ? "opacity-100" : "opacity-40"
            }`}
          onClick={() => setDarkMode(false)}
        >
          {"WINTER".split("").map((letter, index) => (
            <div
              key={`winter-${index}`}
              className="
          w-5
          flex
          justify-center
          items-center
          my-[1px]
          md:my-1
          hover:scale-110
          transition-transform
        "
            >
              <FuzzyText
                baseIntensity={0}
                hoverIntensity={0.25}
                fontSize="1rem"
                enableHover={true}
                color="var(--text)"
              >
                {letter}
              </FuzzyText>
            </div>
          ))}
        </div>
      </div>

      <Suspense fallback={<div className="fixed inset-0 z-0"></div>}>
        <ParticleBackground />
      </Suspense>
    </div>
  );
}

export default App;
