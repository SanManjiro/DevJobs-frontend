import Link from "next/link";

interface JobListingCardProps {
  id: string;
  title: string;
  company: string;
  logoText: string;
  tags: string[];
  description: string;
  salary: string;
  postedAt: string;
}

export function JobListingCard({ id, title, company, logoText, tags, description, salary, postedAt }: JobListingCardProps) {
  return (
    <Link href={`/jobs/${id}`} className="block border border-earth rounded-[4px] p-6 bg-matte hover:border-coral transition-colors cursor-pointer text-left no-underline">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-display font-bold uppercase text-lg text-beige mb-1">{title}</h3>
          <p className="text-sage text-sm">{company}</p>
        </div>
        <div className="w-12 h-12 rounded-[4px] bg-earth flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-beige">{logoText}</span>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span key={tag} className="px-2 py-1 border border-earth rounded-[2px] text-umber text-xs font-medium uppercase">
            {tag}
          </span>
        ))}
      </div>
      
      <div className="mb-4 pb-4 border-b border-umber">
        <p className="text-beige text-sm line-clamp-2">{description}</p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-coral font-bold text-sm">{salary}</div>
        <div className="text-umber text-xs">{postedAt}</div>
      </div>
    </Link>
  );
}
