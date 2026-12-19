import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Download, Mail, Check } from "lucide-react";
import rustIcon from "../../assets/rust.png";

const LinkedInIcon = ({ size = 20 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const GitHubIcon = ({ size = 20 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
);

const profileImage = "https://ik.imagekit.io/shubhampathak/portfolio/me.jpeg";

export const About = () => {
    const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
    const [copiedEmail, setCopiedEmail] = useState(false);

    const handleCopyEmail = (e: React.MouseEvent) => {
        e.preventDefault();
        navigator.clipboard.writeText("shubhamxkcd@gmail.com");
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
    };

    const skills = [
        { id: "javascript", name: "JavaScript", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/javascript-original.svg?updatedAt=1777358255855" },
        { id: "react", name: "React", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/react-original.svg" },
        { id: "nodejs", name: "Node.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/nodejs-original.svg" },
        { id: "expressjs", name: "Express.js", icon: "https://ik.imagekit.io/shubhampathak/portfolio/express.png?tr=f-auto,lo-true" },
        { id: "rust", name: "Rust", icon: rustIcon },
        { id: "linux", name: "Linux", icon: "https://ik.imagekit.io/shubhampathak/portfolio/icons/linux-original.svg" }
    ];

    const socials = [
        {
            href: "https://www.linkedin.com/in/shubham-pathak-05366b272/",
            label: "Open LinkedIn profile",
            icon: LinkedInIcon
        },
        {
            href: "mailto:shubhamxkcd@gmail.com",
            label: "Copy email address",
            icon: Mail
        },
        {
            href: "https://github.com/shubham-pathak1",
            label: "Open GitHub profile",
            icon: GitHubIcon
        }
    ];

    return (
        <section className="min-h-[85vh] flex flex-col justify-center mb-24 relative">
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col md:grid md:grid-cols-[290px_1fr] lg:grid-cols-[320px_1fr] gap-4 md:gap-10 items-start"
            >
                <div className="flex flex-row md:flex-col md:mx-0 gap-4 sm:gap-5 md:gap-8 items-center md:items-start shrink-0 w-full md:w-auto mb-2 md:mb-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-[290px] lg:w-[320px] md:h-auto md:aspect-[4/5] rounded-full md:rounded-[1.75rem] overflow-hidden bg-surface shrink-0">
                        <img
                            src={profileImage}
                            alt="Shubham Pathak"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-[52%_46%] scale-[4.9] origin-[52%_46%] transition-transform duration-700 ease-out"
                        />
                    </div>

                    <div className="flex md:hidden flex-col gap-1">
                        <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                            Shubham Pathak
                        </h2>
                        <p className="text-sm font-medium text-text-secondary">Product & Full Stack Dev</p>
                    </div>
                </div>

                <div className="flex flex-col items-start text-left w-full">
                    <h1 className="sr-only">
                        Shubham Pathak | Software Engineer
                    </h1>

                    <div className="mb-4 md:mb-2">
                        <h2 className="hidden md:block text-2xl md:text-3xl font-bold text-text-primary leading-tight whitespace-nowrap">
                            Shubham Pathak
                        </h2>
                        <p className="hidden md:block text-base font-medium text-text-secondary mt-0.5">
                            Product & Web Dev
                        </p>
                    </div>

                    <div className="space-y-6 mb-8 md:mb-6">
                        <p className="text-text-secondary text-base md:text-xl leading-relaxed">
                            I build things for the{" "}
                            <span className="text-text-primary font-bold">
                                web
                            </span>
                            {" "}and like working on the{" "}
                            <span className="text-text-primary font-bold">
                                product
                            </span>
                            {" "}side of things as well. I also like exploring and contributing to{" "}
                            <span className="text-text-primary font-bold">
                                open source
                            </span>
                            {" "}projects (I try :p), and yeah,{" "}
                            <span className="text-text-primary font-bold">
                                I use Arch btw :)
                            </span>
                        </p>
                    </div>

                    <div className="flex flex-col gap-10 md:gap-8 w-full">
                        <div className="flex flex-col gap-4 items-start">
                            <span className="text-sm md:text-base font-bold text-text-primary">
                                Core stack & tools
                            </span>

                            <div className="flex flex-wrap gap-2.5 md:gap-4 items-center w-full">
                                {skills.map((skill) => (
                                    <div
                                        key={skill.id}
                                        className="relative group/skill z-0 hover:z-[100] focus-within:z-[100] w-10 h-10 flex items-center justify-center"
                                    >
                                        <motion.button
                                            type="button"
                                            onMouseEnter={() => setHoveredSkill(skill.id)}
                                            onMouseLeave={() => setHoveredSkill(null)}
                                            onFocus={() => setHoveredSkill(skill.id)}
                                            onBlur={() => setHoveredSkill(null)}
                                            onTouchStart={() => setHoveredSkill(skill.id)}
                                            whileHover={{
                                                y: -5,
                                                scale: 1.1,
                                                zIndex: 50,
                                                transition: {
                                                    type: "spring",
                                                    stiffness: 400,
                                                    damping: 25
                                                }
                                            }}
                                            aria-label={skill.name}
                                            className="w-10 h-10 rounded-full border border-border/50 grid place-items-center cursor-pointer relative appearance-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-primary focus-visible:outline-offset-2"
                                        >
                                            <img
                                                src={skill.icon}
                                                className="w-5 h-5 object-contain transition-all duration-300 group-hover/skill:grayscale-0 group-hover/skill:scale-110"
                                                alt={skill.name}
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </motion.button>

                                        <AnimatePresence>
                                            {hoveredSkill === skill.id && (
                                                <motion.div
                                                    initial={{
                                                        opacity: 0,
                                                        y: 10,
                                                        x: "-50%"
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                        x: "-50%"
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        y: 5,
                                                        x: "-50%"
                                                    }}
                                                    className="absolute -top-12 left-1/2 px-3 py-1.5 rounded-lg bg-text-primary border border-text-primary shadow-2xl text-bg text-[10px] font-bold whitespace-nowrap z-[9999] pointer-events-none"
                                                >
                                                    {skill.name}

                                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-text-primary rotate-45" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Mobile CTA */}
                        <div className="flex md:hidden items-center gap-3 w-full mb-10">
                            <a
                                href="https://drive.google.com/file/d/13-PHPHpD2RY8jCCkL69jEJYeflOLA3TZ/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open resume in a new tab"
                                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-text-primary text-bg font-bold active:scale-95 transition-all text-xs"
                            >
                                <Download size={14} />
                                Resume / CV
                            </a>

                            <div className="flex items-center gap-4 px-2">
                                {socials.map((social) => {
                                    const Icon = social.icon;
                                    const isEmail = social.href.startsWith("mailto:");

                                    if (isEmail) {
                                        return (
                                            <button
                                                key={social.href}
                                                type="button"
                                                onClick={handleCopyEmail}
                                                aria-label="Copy email address"
                                                title="Click to copy email address"
                                                className="relative text-text-secondary hover:text-text-primary transition-colors cursor-pointer flex items-center justify-center z-[9999]"
                                            >
                                                {copiedEmail ? (
                                                    <Check size={22} className="text-text-primary transition-colors" />
                                                ) : (
                                                    <Icon size={22} />
                                                )}
                                                <AnimatePresence>
                                                    {copiedEmail && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: 6, scale: 0.9 }}
                                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                                            exit={{ opacity: 0, y: 4, scale: 0.9 }}
                                                            transition={{ duration: 0.15 }}
                                                            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-text-primary border border-text-primary shadow-2xl text-bg text-[10px] font-bold whitespace-nowrap z-[9999] pointer-events-none"
                                                        >
                                                            Copied!
                                                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-text-primary rotate-45" />
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </button>
                                        );
                                    }

                                    return (
                                        <a
                                            key={social.href}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                            className="text-text-secondary hover:text-text-primary transition-colors"
                                        >
                                            <Icon size={22} />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Desktop CTA */}
                        <div className="hidden md:flex flex-wrap items-center justify-center md:justify-start gap-6">
                            <div className="flex items-center gap-3 flex-wrap justify-center">
                                <a
                                    href="https://drive.google.com/file/d/13-PHPHpD2RY8jCCkL69jEJYeflOLA3TZ/view?usp=sharing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open resume in a new tab"
                                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-text-primary text-bg font-bold hover:shadow-lg transition-all active:scale-95 text-xs"
                                >
                                    <Download size={16} />
                                    Resume / CV
                                </a>
                            </div>

                            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-hover/50 border border-border/50 overflow-visible">
                                {socials.map((social) => {
                                    const Icon = social.icon;
                                    const isEmail = social.href.startsWith("mailto:");

                                    if (isEmail) {
                                        return (
                                            <button
                                                key={social.href}
                                                type="button"
                                                onClick={handleCopyEmail}
                                                aria-label="Copy email address"
                                                title="Click to copy email address"
                                                className="relative text-text-secondary hover:text-text-primary transition-all p-1.5 cursor-pointer flex items-center justify-center rounded-lg z-[9999]"
                                            >
                                                {copiedEmail ? (
                                                    <Check size={18} className="text-text-primary transition-colors" />
                                                ) : (
                                                    <Icon size={18} />
                                                )}
                                                <AnimatePresence>
                                                    {copiedEmail && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: 6, scale: 0.9 }}
                                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                                            exit={{ opacity: 0, y: 4, scale: 0.9 }}
                                                            transition={{ duration: 0.15 }}
                                                            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-text-primary border border-text-primary shadow-2xl text-bg text-[10px] font-bold whitespace-nowrap z-[9999] pointer-events-none"
                                                        >
                                                            Copied!
                                                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-text-primary rotate-45" />
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </button>
                                        );
                                    }

                                    return (
                                        <a
                                            key={social.href}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                            className="text-text-secondary hover:text-text-primary transition-all p-1.5"
                                        >
                                            <Icon size={18} />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
