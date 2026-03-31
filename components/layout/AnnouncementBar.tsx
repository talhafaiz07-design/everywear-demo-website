import Link from "next/link";
import { MoveRight } from "lucide-react";

interface AnnouncementProps {
  text: string;
  link: string;
  is_active: boolean;
}

export default function AnnouncementBar({ text, link, is_active }: AnnouncementProps) {
  if (!is_active || !text) return null;

  return (
    <div className="bg-gold text-white text-xs font-medium tracking-widest uppercase w-full py-2 px-4 text-center z-50 relative">
      <Link href={link} className="flex items-center justify-center gap-2 hover:opacity-80 transition-opacity">
        {text}
        {link && <MoveRight className="w-3 h-3" />}
      </Link>
    </div>
  );
}
