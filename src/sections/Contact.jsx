import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "shakhianiftekhar@gmail.com",
    href: "mailto:shakhianiftekhar@gmail.com",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/1ftekhar",
    href: "https://github.com/1ftekhar",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/1ftekhar",
    href: "https://www.linkedin.com/in/1ftekhar",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "St. John's, NL",
    href: null,
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Let's{" "}
            <span className="font-serif italic font-normal text-foreground">
              connect.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            I'm looking for an entry-level software development or IT support
            role. If you'd
            like to talk about an opportunity, send me an email or find me on
            GitHub or LinkedIn.
          </p>
        </div>

        <div className="max-w-xl mx-auto space-y-6 animate-fade-in animation-delay-300">
          {/* Contact Info */}
          <div className="glass rounded-3xl p-8">
            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const content = (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">
                        {item.label}
                      </div>
                      <div className="font-medium">{item.value}</div>
                    </div>
                  </>
                );

                // Items without a link (Location) are plain text, not links.
                if (!item.href) {
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 p-4 rounded-xl"
                    >
                      {content}
                    </div>
                  );
                }

                const isExternal = item.href.startsWith("https://");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
                  >
                    {content}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Availability Card */}
          <div className="glass rounded-3xl p-8 border border-primary/30">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="font-medium">Open to Opportunities</span>
            </div>
            <p className="text-muted-foreground text-sm">
              I'm looking for entry-level software development, QA, IT support
              and help desk roles in Newfoundland and Labrador, including hybrid
              positions. Feel free to reach out.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};