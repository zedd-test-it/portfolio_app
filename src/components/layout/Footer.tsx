import { Github, Linkedin, Rss } from "lucide-react";
import { profile } from "@/data/profile";

const iconMap: Record<string, React.ReactNode> = {
  GitHub: <Github size={18} />,
  LinkedIn: <Linkedin size={18} />,
  Blog: <Rss size={18} />,
};

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">
        {/* 저작권 */}
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {profile.name}
          </span>
          . All rights reserved.
        </p>

        {/* 소셜 링크 */}
        <div className="flex items-center gap-4">
          {profile.socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.name} 프로필로 이동`}
              tabIndex={0}
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors duration-200 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            >
              {iconMap[link.name] ?? <Rss size={18} />}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
