
import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "Trade Wise: Stock Trading Game",
    description:
      "A university project: a REST API for a multiplayer stock trading game, built with Node.js, Express and MongoDB. It has bcrypt password hashing, buying and selling at live market prices, portfolios, a leaderboard and transaction history. The front end is an unfinished prototype.",
    image: `${import.meta.env.BASE_URL}projects/trade-wise.png`,
    tags: ["Node.js", "Express", "MongoDB", "REST API"],
    link: null,
    github: "https://github.com/1ftekhar/trade-wise",
  },
  {
    title: "Performance Review Web App (Team Project)",
    description:
      "A peer performance-review web application built by a team of four for a university course, using Python, Bottle and SQLite. Users can register, write and publish reviews, save drafts, search reviews and manage their profile. My contributions: the initial Bottle server structure (moving the app from Flask), the user profile page and routes, the change-password routes, a 17-test route test suite, and project documentation. Source code is private.",
    image: `${import.meta.env.BASE_URL}projects/team-e.jpg`,
    tags: ["Python", "Bottle", "SQLite", "Unit Testing", "Git"],
    link: null,
    github: null,
  },
  {
    title: "Python Automation Scripts",
    description:
      "Two small practice scripts: a command-line currency converter that fetches live exchange rates from a REST API, and a batch image editor that sharpens photos and converts them to greyscale. The API key is read from an environment variable.",
    image: `${import.meta.env.BASE_URL}projects/automation.png`,
    tags: ["Python", "REST API", "Pillow"],
    link: null,
    github: "https://github.com/1ftekhar/Basic_Automation",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Things I've
            <span className="font-serif italic font-normal text-foreground">
              {" "}
              worked on.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A collection of academic and personal projects showcasing
            my experience with programming, application development,
            technical problem-solving, and software testing.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div
                  className="absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent opacity-60"
                />

                {/* Overlay Links */}
                {(project.link || project.github) && (
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title}`}
                        className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </div>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton
            href="https://github.com/1ftekhar"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
