/* eslint-disable */

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { SiMedium } from "@icons-pack/react-simple-icons";
import {
  SITE_GITHUB_URL,
  SITE_X_URL,
  SITE_LINKEDIN_URL,
  SITE_MEDIUM_URL
} from "@/lib/constants";

// Social links
const socialLinks = [
  {
    name: "GitHub",
    url: SITE_GITHUB_URL,
    icon: <Github className="h-5 w-5" />
  },
  {
    name: "LinkedIn",
    url: SITE_LINKEDIN_URL,
    icon: <Linkedin className="h-5 w-5" />
  },
  {
    name: "Medium",
    url: SITE_MEDIUM_URL,
    icon: <SiMedium className="h-5 w-5" />
  },
  {
    name: "Twitter",
    url: SITE_X_URL,
    icon: <Twitter className="h-5 w-5" />
  },
  {
    name: "Email",
    url: "mailto:muralidhar2k4@gmail.com",
    icon: <Mail className="h-5 w-5" />
  }
];

// Navigation links
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blogs" },
  { name: "Contact", href: "/contact" }
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <div className="container max-w-5xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-2 space-y-4">
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                AM
              </div>
              <span className="font-semibold text-lg">Muralidhar Reddy Aasireddy</span>
            </motion.div>
            <motion.p
              className="text-muted-foreground text-sm"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Full Stack Web Developer building modern apps using React, Next.js and
              TypeScript. Based in Hyderabad, India.
            </motion.p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <motion.h3
              className="font-medium"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              Quick Links
            </motion.h3>
            <motion.ul
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <motion.h3
              className="font-medium"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
            >
              Connect
            </motion.h3>
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {socialLinks
                .filter((social) => Boolean(social.url))
                .filter((social) => social.url !== "mailto:")
                .map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 w-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Copyright */}
        <motion.div
          className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <p>© {currentYear} Muralidhar Reddy Aasireddy. All rights reserved.</p>
          <p className="mt-1">
            Built with Next.js, Tailwind CSS, and Shadcn UI
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
