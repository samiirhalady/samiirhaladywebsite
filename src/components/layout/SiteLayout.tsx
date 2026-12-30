import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  Sparkles,
} from "lucide-react";
import { SocialLinks, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { products, services, siteSettings } from "@/lib/content";
import { getContextualWhatsAppMessage } from "@/lib/whatsapp";
import { useConversation } from "@/components/conversion/ConversationContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ConversationDialog } from "@/components/conversion/ConversationDialog";
import { FloatingWhatsApp } from "@/components/conversion/FloatingWhatsApp";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openConversation } = useConversation();

  const searchParams = new URLSearchParams(location.search);
  const isAdsFocusMode = searchParams.get("ads") === "1";
  const normalizedPath = location.pathname.replace(/\/+$/, "");
  const isStandaloneWorkshopMode =
    normalizedPath.endsWith("/prompt-builder") ||
    normalizedPath.endsWith("/invite");

  if (isStandaloneWorkshopMode) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-navy-900 overflow-x-clip">
        <div className="grid grid-cols-2 h-1.5 w-full">
          <div className="bg-navy" />
          <div className="bg-gold" />
        </div>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {siteSettings.brandName} · Value-Addition
          Live Masterclass Tool
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-navy-900 overflow-x-clip">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        {/* 4px Split Brand Bar mirroring the Logo's Blue & Gold Arcs */}
        <div className="grid grid-cols-2 h-1 w-full">
          <div className="bg-navy" />
          <div className="bg-gold" />
        </div>

        <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Official Circular Logo + Brand Name + Desktop Nav */}
          <div className="flex items-center gap-4 lg:gap-6 min-w-0 flex-1 lg:flex-none">
            <Link
              to="/"
              aria-label="Samiir Halady | From Known to Icon"
              className="flex items-center gap-2 sm:gap-3 leading-tight group min-w-0 lg:shrink-0"
            >
              <img
                src="/images/samiir-logo.jpg"
                alt="Samiir Halady | From Known to Icon"
                className="h-10 w-10 sm:h-14 sm:w-14 rounded-full object-contain bg-white border border-slate-200 shadow-sm group-hover:scale-105 transition-transform shrink-0"
              />
              <div className="min-w-0">
                <div className="font-heading text-sm sm:text-lg font-extrabold tracking-tight text-navy group-hover:text-navy-600 truncate">
                  SAMIIR HALADY
                </div>
                <div className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-gold-700 leading-tight truncate">
                  {siteSettings.positioning}
                </div>
              </div>
            </Link>

            {!isAdsFocusMode && (
              <nav className="hidden lg:flex items-center gap-1">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/">Home</Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-1">
                      Offerings
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-72">
                    {services.map((service) => (
                      <DropdownMenuItem key={service.slug} asChild>
                        <Link
                          to={service.routePath}
                          className="flex flex-col items-start gap-0.5 py-2"
                        >
                          <span className="font-semibold text-navy-900">
                            {service.title}
                          </span>
                          <span className="text-xs text-slate-500">
                            {service.eyebrow}
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link
                        to="/solopreneur-website-offer"
                        className="flex items-center justify-between py-2 font-semibold text-gold-700"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="h-4 w-4" />
                          24x7 Solopreneur Website Offer
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button variant="ghost" size="sm" asChild>
                  <Link to="/products">Products &amp; AI Labs</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/free-tools">Free Tools</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/masterclasses">Masterclasses</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/about">About</Link>
                </Button>
              </nav>
            )}
          </div>

          {/* Right: Actions + Mobile Drawer + Top-Right Corner Official Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {isAdsFocusMode ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    openConversation({
                      defaultTab: "whatsapp",
                      contextTitle: "Header WhatsApp",
                      whatsappPrefill: getContextualWhatsAppMessage(
                        location.pathname
                      ),
                    })
                  }
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </Button>
                <Button
                  size="sm"
                  onClick={() =>
                    openConversation({
                      defaultTab: "book",
                      contextTitle: location.pathname,
                    })
                  }
                >
                  Start a Conversation
                </Button>
              </>
            ) : (
              <>
                <div className="hidden lg:flex items-center gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openConversation({
                        defaultTab: "whatsapp",
                        contextTitle: "Header WhatsApp",
                        whatsappPrefill: getContextualWhatsAppMessage(
                          location.pathname
                        ),
                      })
                    }
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </Button>
                  <Button
                    size="sm"
                    onClick={() =>
                      openConversation({
                        defaultTab: "book",
                        contextTitle: "Header CTA",
                      })
                    }
                  >
                    Start a Conversation
                  </Button>
                </div>

                {/* Mobile & Tablet (< lg) Controls */}
                <div className="flex lg:hidden items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() =>
                      openConversation({
                        defaultTab: "book",
                        contextTitle: "Mobile Header",
                      })
                    }
                  >
                    Talk Now
                  </Button>
                  <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="icon" aria-label="Menu">
                        <Menu className="h-5 w-5" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle className="text-navy">{siteSettings.brandName}</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6 flex flex-col gap-2">
                        <Link
                          to="/"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
                        >
                          Home
                        </Link>
                        <div className="px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wider text-gold-700">
                          Offerings
                        </div>
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            to={service.routePath}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-md px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                          >
                            {service.title}
                          </Link>
                        ))}
                        <Link
                          to="/solopreneur-website-offer"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm font-semibold text-gold-700 bg-gold-50 hover:bg-gold-100"
                        >
                          Solopreneur 24x7 Offer
                        </Link>
                        <div className="px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wider text-gold-700">
                          Explore
                        </div>
                        <Link
                          to="/products"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                        >
                          Products &amp; AI Labs
                        </Link>
                        <Link
                          to="/free-tools"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                        >
                          Free Diagnostic Tools
                        </Link>
                        <Link
                          to="/masterclasses"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                        >
                          Masterclasses
                        </Link>
                        <Link
                          to="/about"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                        >
                          About Samiir
                        </Link>
                        <Link
                          to="/contact"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-3 py-2 text-sm text-navy-900 hover:bg-navy-50"
                        >
                          Contact
                        </Link>
                        <div className="px-3 pt-4 pb-1 text-xs font-bold uppercase tracking-wider text-gold-700">
                          Connect
                        </div>
                        <div className="px-3">
                          <SocialLinks variant="light" compact />
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-navy-50/90 to-navy-100/70 text-slate-700 border-t border-navy-200">
        <div className="grid grid-cols-2 h-1 w-full">
          <div className="bg-navy" />
          <div className="bg-gold" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/samiir-logo.jpg"
                  alt="Samiir Halady | From Known to Icon"
                  className="h-14 w-14 rounded-full object-contain bg-white p-0.5 shadow-sm shrink-0"
                />
                <div>
                  <div className="font-heading text-lg font-bold text-navy">
                    {siteSettings.brandName}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-gold-700 mt-0.5">
                    {siteSettings.positioning} · {siteSettings.brandArc}
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Unifying 29+ years of strategic marketing authority with AI
                Agents, Automations, Custom AI Builds, and Bespoke AI Training.
              </p>
              <SocialLinks variant="light" />
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                Offerings
              </h4>
              <ul className="space-y-2 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={s.routePath}
                      className="text-slate-700 hover:text-navy transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/solopreneur-website-offer"
                    className="text-gold-700 font-semibold hover:text-navy transition-colors"
                  >
                    Solopreneur 24x7 Offer
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                Products &amp; AI Labs
              </h4>
              <ul className="space-y-2 text-sm">
                {products.map((p) => (
                  <li key={p.slug}>
                    {p.directExternalLanding ? (
                      <a
                        href={p.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-700 hover:text-navy transition-colors"
                      >
                        {p.name}{" "}
                        <span className="text-[11px] text-slate-500">
                          ({p.status === "live" ? "Live" : "Testing"})
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={`/products/${p.slug}`}
                        className="text-slate-700 hover:text-navy transition-colors"
                      >
                        {p.name}{" "}
                        <span className="text-[11px] text-slate-500">
                          ({p.status === "live" ? "Live" : "Testing"})
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                Connect
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/free-tools"
                    className="text-slate-700 hover:text-navy transition-colors"
                  >
                    Free Diagnostics
                  </Link>
                </li>
                <li>
                  <Link
                    to="/masterclasses"
                    className="text-slate-700 hover:text-navy transition-colors"
                  >
                    Masterclasses
                  </Link>
                </li>
                <li>
                  <Link
                    to="/networking-1-to-1"
                    className="text-slate-700 hover:text-navy transition-colors"
                  >
                    Networking 1-to-1
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-slate-700 hover:text-navy transition-colors"
                  >
                    About Samiir
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-slate-700 hover:text-navy transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-navy-200/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <p>
              © {new Date().getFullYear()} {siteSettings.brandName} ·{" "}
              {siteSettings.positioning}. All rights reserved.
            </p>
            <p className="font-semibold text-gold-700">{siteSettings.brandArc}</p>
          </div>
        </div>
      </footer>

      <ConversationDialog />
      <FloatingWhatsApp />
    </div>
  );
}
