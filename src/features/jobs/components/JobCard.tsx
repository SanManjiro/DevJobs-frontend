import Link from "next/link";
import { Icon } from "@iconify/react";

interface JobCardProps {
  id: string | number;
  title: string;
  company: string;
  logoColor?: string;
  logoIcon?: string;
  location: string;
  salary: string;
  type: string;
}

export function JobCard({ 
  id, 
  title, 
  company, 
  logoColor = "#35211A", 
  logoIcon = "lucide:building-2", 
  location, 
  salary, 
  type 
}: JobCardProps) {
  return (
    <Link href={`/jobs/${id}`} className="group block border border-umber rounded-[4px] p-6 hover:border-earth transition-colors bg-matte relative overflow-hidden">
      <div className="flex items-start justify-between mb-6">
        <div className="w-14 h-14 border border-earth rounded-[4px] flex items-center justify-center" style={{ backgroundColor: logoColor }}>
          <Icon icon={logoIcon} className="text-2xl text-beige" />
        </div>
        <div className="flex gap-2">
          <span className="border border-umber text-sage text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded-[4px]">{type}</span>
        </div>
      </div>
      <h3 className="text-beige font-display text-2xl uppercase tracking-tight mb-1 group-hover:text-coral transition-colors">{title}</h3>
      <p className="text-sage font-medium mb-6">{company}</p>
      <div className="flex items-center gap-4 text-sm text-sage font-light">
        <span className="flex items-center gap-1"><Icon icon="lucide:banknote" /> {salary}</span>
        <span className="flex items-center gap-1"><Icon icon="lucide:map-pin" /> {location}</span>
      </div>
    </Link>
  );
}
