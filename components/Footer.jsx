import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="p-6 text-sm">
      <div className="container mx-auto flex flex-wrap gap-5 justify-between items-center">
        <p className="text-gray-500">&copy; 2014-2025 Party. All Rights Reversed.</p>
        <div className="flex items-center gap-5">
          <Facebook className="text-gray-500"/>
          <Twitter className="text-gray-500"/>
          <Youtube className="text-gray-500"/>
          <Instagram className="text-gray-500"/>
        </div>
      </div>
    </footer>
  )
}