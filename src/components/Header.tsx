'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button';
import { useTheme } from '@/components/ThemeProvider';
import { useLanguage } from '@/components/LanguageProvider';
import { Menu, X, ChevronDown, Sun, Moon, Languages, Search } from 'lucide-react';

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const { dict, lang, toggleLang } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const navLinks = [
        {
            href: '/services',
            label: dict.nav.services,
            dropdown: [
                { href: '/services/managed-services', label: dict.nav.servicesDropdown.managedServices },
                { href: '/services/cloud-solutions', label: dict.nav.servicesDropdown.cloudSolutions },
                { href: '/services/network-setup', label: dict.nav.servicesDropdown.networkSetup },
                { href: '/services/remote-support', label: dict.nav.servicesDropdown.remoteSupport },
                { href: '/services/security', label: dict.nav.servicesDropdown.security },
                { href: '/services/technical-writing', label: dict.nav.servicesDropdown.technicalWriting },
                { href: '/services/it-automation', label: dict.nav.servicesDropdown.itAutomation },
                { href: '/services/website-development', label: dict.nav.servicesDropdown.websiteDevelopment },
                { href: '/it-services', label: dict.nav.servicesDropdown.itServices },
                { href: '/it-consulting', label: dict.nav.servicesDropdown.itConsulting },
            ]
        },
        {
            href: '/solutions',
            label: dict.nav.solutions,
            dropdown: [
                { href: '/solutions/data-analytics', label: dict.nav.solutionsDropdown.dataAnalytics },
                { href: '/solutions/digital-transformation', label: dict.nav.solutionsDropdown.digitalTransformation },
                { href: '/solutions/cybersecurity-strategy', label: dict.nav.solutionsDropdown.cybersecurityStrategy },
                { href: '/solutions/custom-it-solutions', label: dict.nav.solutionsDropdown.customItSolutions },
                { href: '/solutions/website-optimization', label: dict.nav.solutionsDropdown.websiteOptimization },
            ]
        },
        {
            href: '/apps',
            label: dict.nav.apps,
            dropdown: [
                { href: '/apps/contact-syncmate', label: dict.nav.appsDropdown.contactSyncMate },
                { href: '/apps/deepticker', label: dict.nav.appsDropdown.deepTicker },
                { href: '/apps/pixel-color-picker', label: dict.nav.appsDropdown.pixelColorPicker },
                { href: '/apps/screengrabber', label: dict.nav.appsDropdown.screenGrabber },
            ]
        },
        { href: '/industries', label: dict.nav.industries },
        {
            href: '/case-studies',
            label: dict.nav.resources,
            dropdown: [
                { href: '/case-studies', label: dict.nav.resourcesDropdown.caseStudies },
                { href: '/blog', label: dict.nav.resourcesDropdown.blog },
                { href: '/knowledge-base', label: dict.nav.resourcesDropdown.knowledgeBase },
                { href: '/checklists', label: dict.nav.resourcesDropdown.itChecklists },
                { href: '/tools', label: dict.nav.resourcesDropdown.freeTools },
                { href: '/testimonials', label: dict.nav.resourcesDropdown.testimonials },
                { href: '/support', label: dict.nav.resourcesDropdown.support },
            ]
        },
        { href: '/about', label: dict.nav.about },
    ];

    useEffect(() => {
        if (isOpen) {
            document.body.classList.add('overflow-hidden');
        } else {
            document.body.classList.remove('overflow-hidden');
        }
        return () => {
            document.body.classList.remove('overflow-hidden');
        };
    }, [isOpen]);

    const handleDropdown = (href: string) => {
        if (openDropdown === href) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(href);
        }
    };

    return (
        <header className="fixed top-0 left-0 w-full bg-surface-0/90 backdrop-blur border-b border-line z-[999]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                            <Image
                                src="/images/brand/logo.webp"
                                alt="W1IT Solutions Logo"
                                width={40}
                                height={40}
                                priority
                            />
                            <span className="text-xl font-bold text-fg">W1IT Solutions</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <div key={link.href} className="relative">
                                {link.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => handleDropdown(link.href)}
                                            aria-expanded={openDropdown === link.href}
                                            aria-haspopup="true"
                                            className="flex items-center text-base font-medium text-fg-muted hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2968D8] focus-visible:ring-offset-2 rounded"
                                        >
                                            <span>{link.label}</span>
                                            <ChevronDown className={`ml-2 h-5 w-5 ${openDropdown === link.href ? 'transform rotate-180' : ''}`} aria-hidden="true" />
                                        </button>
                                        {openDropdown === link.href && (
                                            <div className="absolute z-10 -ml-4 mt-3 transform px-2 w-screen max-w-md sm:px-0 lg:ml-0 lg:left-1/2 lg:-translate-x-1/2">
                                                <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden">
                                                    <div className="relative grid gap-6 bg-surface-0 px-5 py-6 sm:gap-8 sm:p-8">
                                                        {link.dropdown.map((item) => (
                                                            <Link
                                                                key={item.href}
                                                                href={item.href}
                                                                className="-m-3 p-3 flex items-start rounded-lg hover:bg-surface-1"
                                                                onClick={() => setOpenDropdown(null)}
                                                            >
                                                                <div className="ml-4">
                                                                    <p className="text-base font-medium text-fg">{item.label}</p>
                                                                </div>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="text-base font-medium text-fg-muted hover:text-fg"
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Desktop CTA Button */}
                    <div className="hidden lg:flex items-center gap-2">
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-site-search'))}
                            aria-label="Search the site"
                            className="flex items-center gap-1 px-2 py-2 rounded-lg text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-1 transition-colors"
                        >
                            <Search className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                            onClick={toggleLang}
                            aria-label={lang === 'en' ? 'Switch to Traditional Chinese' : '切換為英文'}
                            className="flex items-center gap-1 px-2 py-2 rounded-lg text-sm font-medium text-fg-muted hover:text-fg hover:bg-surface-1 transition-colors"
                        >
                            <Languages className="h-5 w-5" aria-hidden="true" />
                            <span>{dict.common.langToggleLabel}</span>
                        </button>
                        <button
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="p-2 rounded-lg text-fg-muted hover:text-fg hover:bg-surface-1 transition-colors"
                        >
                            {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
                        </button>
                        <Button href="/contact" variant="primary">
                            {dict.common.getStarted}
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="-mr-2 flex items-center gap-1 lg:hidden">
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-site-search'))}
                            aria-label="Search the site"
                            className="p-2 rounded-lg text-fg-muted hover:text-fg hover:bg-surface-1 transition-colors"
                        >
                            <Search className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                            onClick={toggleLang}
                            aria-label={lang === 'en' ? 'Switch to Traditional Chinese' : '切換為英文'}
                            className="flex items-center gap-0.5 px-1.5 py-2 rounded-lg text-xs font-medium text-fg-muted hover:text-fg hover:bg-surface-1 transition-colors"
                        >
                            <Languages className="h-5 w-5" aria-hidden="true" />
                            <span>{dict.common.langToggleLabel}</span>
                        </button>
                        <button
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="p-2 rounded-lg text-fg-muted hover:text-fg hover:bg-surface-1 transition-colors"
                        >
                            {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="bg-surface-0 rounded-md p-2 inline-flex items-center justify-center text-fg-subtle hover:text-fg-muted hover:bg-surface-1 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="lg:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <div key={link.href}>
                                {link.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => handleDropdown(link.href)}
                                            aria-expanded={openDropdown === link.href}
                                            aria-haspopup="true"
                                            className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-fg-muted hover:text-fg hover:bg-surface-1 focus-visible:ring-2 focus-visible:ring-[#2968D8] focus-visible:ring-inset"
                                        >
                                            <span>{link.label}</span>
                                            <ChevronDown className={`ml-2 h-5 w-5 ${openDropdown === link.href ? 'transform rotate-180' : ''}`} aria-hidden="true" />
                                        </button>
                                        {openDropdown === link.href && (
                                            <div className="px-3 pt-2 pb-3 space-y-1">
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        className="block px-3 py-2 rounded-md text-base font-medium text-fg-muted hover:text-fg hover:bg-surface-1"
                                                        onClick={() => {
                                                            setIsOpen(false);
                                                            setOpenDropdown(null);
                                                        }}
                                                    >
                                                        {item.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-fg-muted hover:text-fg hover:bg-surface-1"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="py-3 px-5">
                        <Button href="/contact" variant="primary" className="w-full" onClick={() => setIsOpen(false)}>
                            {dict.common.getStarted}
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}
