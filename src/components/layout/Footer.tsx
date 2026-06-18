'use client';

import { Container } from '@/components/shared';
import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

/**
 * Footer Component
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white">
      <Container className="py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">About LRDN</h3>
            <p className="text-blue-100 text-sm">
              Advancing research, development and innovation in Liberia through evidence-based solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-blue-100 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-blue-100 hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-blue-100 hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-blue-100 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition">
                  Research & Development
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition">
                  Capacity Building
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition">
                  Consultancy
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition">
                  Partnerships
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-blue-100">Police Academy Community, Zone 3, Block D, Old Sanitation Yard, Winger Compound, Monrovia, Liberia</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+2310881117999" className="text-blue-100 hover:text-white transition">
                  +231(0)881-117-999
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@lrdnliberia.com" className="text-blue-100 hover:text-white transition">
                  info@lrdnliberia.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-blue-100">
            <p>&copy; {currentYear} LRDN. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                Design & Development By Stanley T M Menbah Jr
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
