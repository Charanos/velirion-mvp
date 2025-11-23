"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Github, MessageCircle, Twitter, Youtube, FileText, Code, Shield } from "lucide-react";

export function MarketingFooter() {
  const productLinks = [
    { label: "Launch App", href: "/join" },
    { label: "Whitepaper (PDF)", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "Smart Contracts", href: "#" },
    { label: "Audit Report", href: "#" },
    { label: "Brand Kit", href: "#" },
  ];

  const communityLinks = [
    { label: "Telegram Announcement", href: "#", icon: MessageCircle },
    { label: "Telegram Community", href: "#", icon: MessageCircle },
    { label: "Discord Server", href: "#", icon: MessageCircle },
    { label: "X/Twitter", href: "#", icon: Twitter },
    { label: "YouTube Channel", href: "#", icon: Youtube },
    { label: "GitHub", href: "#", icon: Github },
  ];

  const legalLinks = [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Settings", href: "#" },
    { label: "Disclaimer", href: "#" },
    { label: "Contact Support", href: "#" },
  ];

  return (
    <footer className="bg-velirion-void/95 border-t border-velirion-surge/20">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/velirion-app-logo.png"
                alt="Velirion"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="font-display font-semibold text-xl text-white">
                Velirion
              </span>
            </Link>
            
            <p className="text-sm text-white/70 max-w-sm">
              Earn by participating, not just holding.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              {communityLinks.slice(3).map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-white/60 hover:text-velirion-surge transition-colors p-2"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h3 className="font-heading font-medium text-white mb-6">Product</h3>
            <ul className="space-y-4">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-velirion-surge transition-colors flex items-center space-x-2"
                  >
                    {link.label === "Launch App" && <Code className="w-4 h-4" />}
                    {link.label === "Whitepaper (PDF)" && <FileText className="w-4 h-4" />}
                    {link.label === "Audit Report" && <Shield className="w-4 h-4" />}
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Column */}
          <div>
            <h3 className="font-heading font-medium text-white mb-6">Community</h3>
            <ul className="space-y-4">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 hover:text-velirion-surge transition-colors flex items-center space-x-2"
                  >
                    <link.icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-heading font-medium text-white mb-6">Legal</h3>
            <ul className="space-y-4">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-velirion-surge transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 pt-8 border-t border-velirion-surge/20">
          <div className="max-w-md">
            <h3 className="font-heading font-medium text-white mb-2">
              Stay Updated
            </h3>
            <p className="text-sm text-white/70 mb-4">
              Get the latest news on presale phases, staking rewards, and governance updates.
            </p>
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-velirion-void/50 border border-velirion-surge/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-velirion-surge"
              />
              <Button className="bg-velirion-dawn hover:bg-velirion-dawn/90 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-velirion-surge/20 bg-velirion-void">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <p className="text-sm text-white/60">
              © 2025 Velirion. Built with ❤️ in Nairobi.
            </p>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-velirion-growth rounded-full animate-pulse"></div>
                <span className="text-white/60">Network Status: Live</span>
              </div>
              
              <select className="bg-transparent border border-velirion-surge/20 rounded px-2 py-1 text-white/60 text-sm">
                <option value="en">EN</option>
                <option value="sw">SW</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
