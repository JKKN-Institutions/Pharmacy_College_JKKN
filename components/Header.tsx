"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { topMenuItems, bottomMenuItems, navigationMenu, type SubmenuItem, type NavItem } from "@/data/siteData";
import { useIsMobile } from "@/hooks/use-mobile";
import EnquiryButton from "@/components/lead/EnquiryButton"

// "Enquire Now" opens the 3-box enquiry form in place - on the homepage since 2026-10-16, on every
// page since 2026-10-22 (the provider sits in app/layout.tsx). APPLY_HREF is only the fallback for a
// page rendered without the provider. Leads keep home-header on "/" and are tagged header elsewhere.
const APPLY_HREF = "https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=components-header";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [activeNestedSubmenu, setActiveNestedSubmenu] = useState<string | null>(null);
  const [activeThirdLevelSubmenu, setActiveThirdLevelSubmenu] = useState<string | null>(null);
  const [mobileOpenMenus, setMobileOpenMenus] = useState<Set<string>>(new Set());
  const [hasHydrated, setHasHydrated] = useState(false);
  const isMobile = useIsMobile();
  const headerSource = usePathname() === "/" ? "home-header" : "header";

  // Track hydration to prevent SSR mismatch
  useEffect(() => {
    setHasHydrated(true);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close mobile menu when bottom navbar becomes active
  useEffect(() => {
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [isMobile]);

  const toggleMobileMenu = (label: string) => {
    const newSet = new Set(mobileOpenMenus);
    if (newSet.has(label)) {
      newSet.delete(label);
    } else {
      newSet.add(label);
    }
    setMobileOpenMenus(newSet);
  };

  const renderMenuItem = (item: NavItem) => (
    <div
      key={item.label}
      className="relative group"
      onMouseEnter={() => item.submenu && setActiveSubmenu(item.label)}
      onMouseLeave={() => {
        setActiveSubmenu(null);
        setActiveNestedSubmenu(null);
        setActiveThirdLevelSubmenu(null);
      }}
    >
      {item.submenu ? (
        <Link
          href={item.href}
          aria-haspopup="true"
          aria-expanded={activeSubmenu === item.label}
          className="text-black hover:text-primary focus:text-primary focus:outline-none font-semibold text-[11px] md:text-[12px] lg:text-[13px] px-1.5 min-[1536px]:px-3 py-2 transition-colors whitespace-nowrap flex items-center gap-1"
        >
          {item.label}
          <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3 fill-current" viewBox="0 0 12 12">
            <path d="M6 9L1 4h10z" />
          </svg>
        </Link>
      ) : (
        <Link
          href={item.href}
          target={item.target}
          rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
          className="text-black hover:text-primary focus:text-primary focus:outline-none font-semibold text-[11px] md:text-[12px] lg:text-[13px] px-1.5 min-[1536px]:px-3 py-2 transition-colors whitespace-nowrap flex items-center gap-1"
        >
          {item.label}
        </Link>
      )}

      {/* First Level Submenu */}
      {item.submenu && activeSubmenu === item.label && (
        <div className={`absolute top-full mt-0 bg-white shadow-lg py-2 ${['ABOUT', 'COMMITTEE', 'FACILITIES', 'OTHERS'].includes(item.label) ? 'min-w-[240px] md:min-w-[360px] lg:min-w-[520px]' : 'min-w-[200px] md:min-w-[240px]'} border border-gray-200 z-50 ${['OTHERS', 'PLACEMENT'].includes(item.label) ? 'right-0' : 'left-0'}`}>
          <div className={`${['ABOUT', 'COMMITTEE', 'FACILITIES', 'OTHERS'].includes(item.label) ? 'grid grid-cols-2 gap-0 relative' : ''}`}>
            {/* Center divider line for 2-column layouts */}
            {['ABOUT', 'COMMITTEE', 'FACILITIES', 'OTHERS'].includes(item.label) && (
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
            )}

            {item.submenu.map((subitem: SubmenuItem) => (
              <div
                key={subitem.label}
                className="relative group/nested"
                onMouseEnter={() => subitem.submenu && setActiveNestedSubmenu(subitem.label)}
                onMouseLeave={() => !subitem.submenu && setActiveNestedSubmenu(null)}
              >
                {subitem.submenu ? (
                  <Link
                    href={subitem.href}
                    aria-haspopup="true"
                    aria-expanded={activeNestedSubmenu === subitem.label}
                    className="w-full block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white focus:bg-primary focus:text-white focus:outline-none transition-colors flex items-center justify-between text-left"
                  >
                    <span>{subitem.label}</span>
                    <svg className={`w-3 h-3 fill-current ml-2 ${['OTHERS', 'COMMITTEE', 'PLACEMENT'].includes(item.label) && subitem.label !== 'Social Work Activities' ? 'rotate-180' : ''}`} viewBox="0 0 12 12">
                      <path d="M4 1l5 5-5 5z" />
                    </svg>
                  </Link>
                ) : (
                  <Link
                    href={subitem.href}
                    target={subitem.target}
                    rel={subitem.target === "_blank" ? "noopener noreferrer" : undefined}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white focus:bg-primary focus:text-white focus:outline-none transition-colors flex items-center justify-between"
                  >
                    <span>{subitem.label}</span>
                  </Link>
                )}

                {/* Nested Submenu */}
                {subitem.submenu && activeNestedSubmenu === subitem.label && (
                  <div className={`absolute top-0 ${['OTHERS', 'COMMITTEE', 'PLACEMENT'].includes(item.label) && subitem.label !== 'Social Work Activities' ? 'right-full mr-0' : 'left-full ml-0'} bg-white shadow-lg py-2 min-w-[260px] border border-gray-200 z-50 overflow-visible`}>
                    {subitem.submenu.map((nestedItem) => (
                      <div
                        key={nestedItem.label}
                        className="relative group/third"
                        onMouseEnter={() => nestedItem.submenu && setActiveThirdLevelSubmenu(nestedItem.label)}
                        onMouseLeave={() => !nestedItem.submenu && setActiveThirdLevelSubmenu(null)}
                      >
                        {nestedItem.submenu ? (
                          <Link
                            href={nestedItem.href}
                            aria-haspopup="true"
                            aria-expanded={activeThirdLevelSubmenu === nestedItem.label}
                            className="w-full block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white focus:bg-primary focus:text-white focus:outline-none transition-colors flex items-center justify-between text-left"
                          >
                            <span>{nestedItem.label}</span>
                            <svg className={`w-3 h-3 fill-current ml-2 ${['OTHERS', 'COMMITTEE', 'PLACEMENT'].includes(item.label) ? 'rotate-180' : ''}`} viewBox="0 0 12 12">
                              <path d="M4 1l5 5-5 5z" />
                            </svg>
                          </Link>
                        ) : (
                          <Link
                            href={nestedItem.href}
                            className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white focus:bg-primary focus:text-white focus:outline-none transition-colors"
                          >
                            {nestedItem.label}
                          </Link>
                        )}

                        {/* Third Level Submenu */}
                        {nestedItem.submenu && activeThirdLevelSubmenu === nestedItem.label && (
                          <div className={`absolute top-0 ${['OTHERS', 'COMMITTEE', 'PLACEMENT'].includes(item.label) ? 'right-full mr-0' : 'left-full ml-0'} bg-white shadow-lg py-2 min-w-[260px] border border-gray-200 z-50 overflow-visible`}>
                            {nestedItem.submenu.map((thirdLevelItem) => (
                              <Link
                                key={thirdLevelItem.label}
                                href={thirdLevelItem.href}
                                className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-primary hover:text-white focus:bg-primary focus:text-white focus:outline-none transition-colors"
                              >
                                {thirdLevelItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm">
      {/* Desktop Header - 2 Row Layout */}
      <div className="hidden min-[1216px]:block">
        <div className="w-full">
          <div className="max-w-[1600px] mx-auto px-2 lg:px-4 min-[1536px]:px-8 py-2">
            <div className="flex items-center gap-1 min-[1536px]:gap-2">
              {/* Logo - Left Side (spans both rows) */}
              <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="JKKN College of Pharmacy - Visit Homepage">
                <Image
                  src="/images/logo.png"
                  alt="JKKN College of Pharmacy"
                  width={192}
                  height={94}
                  className="h-16 lg:h-[72px] xl:h-24 w-auto object-contain"
                  priority
                />
              </Link>

              {/* Navigation Rows Container */}
              <div className="flex-1 flex flex-col gap-0">
                {/* Top Navigation Row */}
                <div className="flex items-center justify-center gap-0 min-[1536px]:gap-1">
                  {topMenuItems.map((item) => renderMenuItem(item))}
                </div>

                {/* Bottom Navigation Row */}
                <div className="flex items-center justify-center gap-0 min-[1536px]:gap-1">
                  {bottomMenuItems.map((item) => renderMenuItem(item))}
                </div>
              </div>

              {/* Apply Now Button - Right Side (spans both rows) */}
              <div className="flex items-center flex-shrink-0">
                <EnquiryButton
                  sourcePage={headerSource}
                  fallbackHref={APPLY_HREF}
                  fallbackLabel="Apply Now"
                  className="bg-[#0b6d41] text-white px-2.5 lg:px-3.5 min-[1536px]:px-5 py-1.5 lg:py-2 rounded font-semibold hover:opacity-90 focus:opacity-90 focus:outline-none transition-opacity min-h-[40px] flex items-center justify-center text-sm sm:text-base whitespace-nowrap"
                >
                  Enquire Now
                </EnquiryButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Header */}
      <nav className="min-[1216px]:hidden w-full py-2 sm:py-3 px-3 sm:px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="JKKN College of Pharmacy - Visit Homepage">
            <Image
              src="/images/logo.png"
              alt="JKKN College of Pharmacy"
              width={154}
              height={75}
              className="h-12 xs:h-14 sm:h-16 w-auto object-contain"
              priority
            />
          </Link>

          {/* Right side buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Apply Now Button */}
            <EnquiryButton
              sourcePage={headerSource}
              fallbackHref={APPLY_HREF}
              fallbackLabel="Apply Now"
              className="bg-[#0b6d41] text-white px-2 xs:px-2.5 sm:px-4 py-1 xs:py-1.5 sm:py-2 rounded font-semibold hover:opacity-90 focus:opacity-90 focus:outline-none transition-opacity min-h-[40px] sm:min-h-[44px] flex items-center justify-center touch-manipulation text-sm sm:text-base"
            >
              Enquire Now
            </EnquiryButton>

            {/* Hamburger Menu Button - Hidden when bottom navbar is active */}
            {(!hasHydrated || !isMobile) && (
              <button
                className="flex flex-col justify-center items-center min-w-[48px] min-h-[48px] w-12 h-12 border-none cursor-pointer bg-transparent z-[70] focus:outline-none rounded"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-black transition-all duration-300 my-1 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-white z-[60] overflow-y-auto max-h-screen pt-16 xs:pt-18 sm:pt-20 pb-4 animate-fade-in">
            <div className="p-3 xs:p-4 sm:p-6 max-w-lg mx-auto">
              {navigationMenu.map((item) => (
                <div key={item.label} className="mb-1.5 sm:mb-2">
                  <div className="flex items-center justify-between">
                    {item.submenu ? (
                      <button
                        onClick={() => toggleMobileMenu(item.label)}
                        className="flex-1 py-3 px-3 xs:px-4 text-black hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none font-semibold rounded-lg text-left flex items-center justify-between min-h-[44px] touch-manipulation transition-colors text-sm xs:text-base"
                      >
                        <span>{item.label}</span>
                        <svg
                          className={`w-4 h-4 fill-current transition-transform duration-300 ${mobileOpenMenus.has(item.label) ? 'rotate-180' : ''}`}
                          viewBox="0 0 12 12"
                        >
                          <path d="M6 9L1 4h10z" />
                        </svg>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        target={item.target}
                        rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                        className={`flex-1 py-3 text-black hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none font-semibold rounded-lg flex items-center min-h-[44px] touch-manipulation transition-colors text-sm xs:text-base ${item.label === 'HOME' ? 'px-6 xs:px-8' : 'px-3 xs:px-4'}`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                  {item.submenu && mobileOpenMenus.has(item.label) && (
                    <div className="pl-3 xs:pl-4 sm:pl-6 mt-1 space-y-1 animate-slide-down">
                      {item.submenu.map((subitem: SubmenuItem) => (
                        <div key={subitem.label}>
                          <div className="flex items-center justify-between">
                            {subitem.submenu ? (
                              <button
                                onClick={() => toggleMobileMenu(subitem.label)}
                                className="flex-1 py-2.5 px-3 xs:px-4 text-xs xs:text-sm text-gray-600 hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none rounded-lg text-left flex items-center justify-between min-h-[40px] touch-manipulation transition-colors"
                              >
                                <span>{subitem.label}</span>
                                <svg
                                  className={`w-3 h-3 fill-current transition-transform duration-300 ${mobileOpenMenus.has(subitem.label) ? 'rotate-180' : ''}`}
                                  viewBox="0 0 12 12"
                                >
                                  <path d="M6 9L1 4h10z" />
                                </svg>
                              </button>
                            ) : (
                              <Link
                                href={subitem.href}
                                className="flex-1 py-2.5 px-3 xs:px-4 text-xs xs:text-sm text-gray-600 hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none rounded-lg min-h-[40px] flex items-center touch-manipulation transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {subitem.label}
                              </Link>
                            )}
                          </div>
                          {subitem.submenu && mobileOpenMenus.has(subitem.label) && (
                            <div className="pl-3 xs:pl-4 mt-1 space-y-1 animate-slide-down">
                              {subitem.submenu.map((nestedItem) => (
                                <div key={nestedItem.label}>
                                  <div className="flex items-center justify-between">
                                    {nestedItem.submenu ? (
                                      <button
                                        onClick={() => toggleMobileMenu(nestedItem.label)}
                                        className="flex-1 py-2 px-3 xs:px-4 text-xs sm:text-sm text-gray-600 hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none rounded-lg text-left flex items-center justify-between min-h-[40px] touch-manipulation transition-colors"
                                      >
                                        <span>{nestedItem.label}</span>
                                        <svg
                                          className={`w-3 h-3 fill-current transition-transform duration-300 ${mobileOpenMenus.has(nestedItem.label) ? 'rotate-180' : ''}`}
                                          viewBox="0 0 12 12"
                                        >
                                          <path d="M6 9L1 4h10z" />
                                        </svg>
                                      </button>
                                    ) : (
                                      <Link
                                        href={nestedItem.href}
                                        className="flex-1 py-2 px-3 xs:px-4 text-xs sm:text-sm text-gray-600 hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none rounded-lg min-h-[40px] flex items-center touch-manipulation transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                      >
                                        {nestedItem.label}
                                      </Link>
                                    )}
                                  </div>
                                  {nestedItem.submenu && mobileOpenMenus.has(nestedItem.label) && (
                                    <div className="pl-3 xs:pl-4 mt-1 space-y-1 animate-slide-down">
                                      {nestedItem.submenu.map((thirdLevelItem) => (
                                        <Link
                                          key={thirdLevelItem.label}
                                          href={thirdLevelItem.href}
                                          className="block py-2 px-3 xs:px-4 text-xs sm:text-sm text-gray-600 hover:bg-gray-50 active:bg-gray-100 hover:text-primary focus:bg-gray-50 focus:text-primary focus:outline-none rounded-lg min-h-[40px] flex items-center touch-manipulation transition-colors"
                                          onClick={() => setIsMenuOpen(false)}
                                        >
                                          {thirdLevelItem.label}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Apply Now Button */}
              <EnquiryButton
                sourcePage={headerSource}
                fallbackHref={APPLY_HREF}
                fallbackLabel="Apply Now"
                className="w-full mt-3 sm:mt-4 py-2 xs:py-2.5 px-3.5 bg-[#0b6d41] text-white font-semibold rounded flex items-center justify-center gap-2 sm:gap-3 min-h-[44px] touch-manipulation hover:opacity-90 focus:opacity-90 focus:outline-none transition-opacity text-sm md:text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Enquire Now
              </EnquiryButton>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
