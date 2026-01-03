import Link from "next/link";
import { Button } from "./ui/Button";

export function Footer() {
  return (
    <footer className="glass border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-heading font-bold text-nexus-teal mb-4">
              Nexus Prep
            </h3>
            <p className="text-slate-gray text-sm max-w-md">
              Study Prep, Powered by AI. Global standard for Adaptive Intelligence
              in educational preparation.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-slate-gray hover:text-nexus-teal transition-colors text-sm"
                >
                  Vision
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-slate-gray hover:text-nexus-teal transition-colors text-sm"
                >
                  Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/product"
                  className="text-slate-gray hover:text-nexus-teal transition-colors text-sm"
                >
                  Product
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Founders</h4>
            <ul className="space-y-2 text-sm text-slate-gray">
              <li>
                <span className="font-medium text-white">Nathaniel Park</span>
                <br />
                <span className="text-xs">CEO</span>
              </li>
              <li>
                <span className="font-medium text-white">Crockett Picache</span>
                <br />
                <span className="text-xs">COO</span>
              </li>
              <li>
                <span className="font-medium text-white">Sebastian Kreamer</span>
                <br />
                <span className="text-xs">CPO</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-slate-gray text-sm">
          <p>&copy; {new Date().getFullYear()} Nexus Prep. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

