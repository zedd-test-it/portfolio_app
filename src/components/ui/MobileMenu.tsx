"use client";

import { X } from "lucide-react";
import { NavItem } from "@/types";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  activeSection: string;
};

export const MobileMenu = ({
  isOpen,
  onClose,
  navItems,
  activeSection,
}: MobileMenuProps) => {
  const handleNavClick = (href: string) => {
    onClose();
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleKeyDown = (e: React.KeyboardEvent, href: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleNavClick(href);
    }
  };

  return (
    <>
      {/* 백드롭 */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 메뉴 패널 */}
      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-white/95 shadow-2xl backdrop-blur-md transition-transform duration-300 dark:bg-slate-900/95 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="모바일 네비게이션 메뉴"
      >
        <div className="flex items-center justify-end p-6">
          <button
            onClick={onClose}
            aria-label="메뉴 닫기"
            tabIndex={0}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-2 px-6">
          {navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                onKeyDown={(e) => handleKeyDown(e, item.href)}
                tabIndex={0}
                role="link"
                aria-label={`${item.label} 섹션으로 이동`}
                className={`cursor-pointer rounded-lg px-4 py-3 text-lg font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
                    : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
};
