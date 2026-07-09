import { Icon } from "@iconify/react";

export function Pagination() {
  return (
    <div className="flex items-center justify-center gap-2 mt-auto">
      <button className="w-10 h-10 border border-earth rounded-[4px] flex items-center justify-center text-earth hover:border-coral hover:text-coral transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
        <Icon icon="lucide:chevron-left" />
      </button>
      <button className="w-10 h-10 border border-coral bg-coral/10 rounded-[4px] flex items-center justify-center text-coral font-medium text-sm transition-colors">
        1
      </button>
      <button className="w-10 h-10 border border-earth rounded-[4px] flex items-center justify-center text-sage hover:border-coral hover:text-coral font-medium text-sm transition-colors">
        2
      </button>
      <button className="w-10 h-10 border border-earth rounded-[4px] flex items-center justify-center text-sage hover:border-coral hover:text-coral font-medium text-sm transition-colors">
        3
      </button>
      <span className="text-earth px-2">...</span>
      <button className="w-10 h-10 border border-earth rounded-[4px] flex items-center justify-center text-sage hover:border-coral hover:text-coral font-medium text-sm transition-colors">
        12
      </button>
      <button className="w-10 h-10 border border-earth rounded-[4px] flex items-center justify-center text-earth hover:border-coral hover:text-coral transition-colors">
        <Icon icon="lucide:chevron-right" />
      </button>
    </div>
  );
}
