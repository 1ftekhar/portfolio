import { Code2, BookOpen, ShieldCheck, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing readable, well-organized code that's easy to understand and change.",
  },
  {
    icon: ShieldCheck,
    title: "Testing",
    description:
      "Writing automated tests for my projects with Mocha, Chai and Python unit tests.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Learning to work with others through Git, code reviews and clear communication.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Building real projects to learn new tools and improve my skills.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Learning by building,
              <span className="font-serif italic font-normal text-foreground">
                {" "}
                one project at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I graduated with a B.Sc. in Computer Science from Memorial University of Newfoundland and Labrador in 2025. At university I studied programming and software fundamentals, and built projects with Node.js, Express and MongoDB (a stock trading game API) and with Python, Bottle and SQLite (a four-person team project).
              </p>
              <p>
                Since graduating I've been learning React and Tailwind CSS by building this portfolio, my first React project. I started from a tutorial template by Pedro Machado and customized it with my own projects and content.
              </p>
              <p>
                My earlier jobs in customer service, payments and record keeping taught me accuracy, working under pressure and clear communication. I'm looking for an entry-level role in software development or IT support where I can keep learning and contribute to a team.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I like turning real problems into working tools."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
