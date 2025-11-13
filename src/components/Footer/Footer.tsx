import React, { JSX } from 'react';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import footerData from '../../data/government/footer.json';
import Link from 'next/link';

const Footer = () => {
  const getSocialIcon = (iconName: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      twitter: <Twitter size={20} />,
      facebook: <Facebook size={20} />,
      linkedin: <Linkedin size={20} />,
    };
    return iconMap[iconName] || null;
  };

  return (
    <footer className="bg-black text-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Products & Government Column */}
          <div>
            {/* Products Section */}
            <div className="mb-12">
              <h3 className="text-xs font-semibold text-gray-400 mb-6 tracking-wider">
                {footerData.sections[0].title}
              </h3>
              <ul className="space-y-4">
                {footerData.sections[0].links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Government Section */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 mb-6 tracking-wider">
                {footerData.government.title}
              </h3>
              <ul className="space-y-4">
                {footerData.government.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 mb-6 tracking-wider">
              {footerData.sections[1].title}
            </h3>
            <ul className="space-y-4">
              {footerData.sections[1].links.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 mb-6 tracking-wider">
              {footerData.sections[2].title}
            </h3>
            <ul className="space-y-4">
              {footerData.sections[2].links.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides Column */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 mb-6 tracking-wider">
              {footerData.sections[3].title}
            </h3>
            <ul className="space-y-4">
              {footerData.sections[3].links.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us Column */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 mb-6 tracking-wider">
              {footerData.social.title}
            </h3>
            <div className="flex gap-4">
              {footerData.social.links.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors"
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getSocialIcon(link.icon)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">{footerData.bottom.copyright}</p>
          <div className="flex gap-6">
            {footerData.bottom.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;