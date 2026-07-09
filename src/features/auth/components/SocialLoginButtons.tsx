"use client";

import { Icon } from "@iconify/react";

export function SocialLoginButtons() {
  const handleSocialLogin = (provider: "google" | "github") => {
    alert(`Redirection vers ${provider}... (À câbler avec le backend)`);
  };

  return (
    <>
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-[1px] bg-umber"></div>
        <span className="text-[10px] uppercase tracking-widest text-sage">Ou continuer avec</span>
        <div className="flex-1 h-[1px] bg-umber"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <button 
          onClick={() => handleSocialLogin("google")}
          type="button" 
          className="h-12 flex items-center justify-center gap-2 border border-earth rounded-[4px] text-beige hover:bg-umber transition-colors"
        >
          <Icon icon="flat-color-icons:google" className="text-lg" />
          <span className="text-xs font-medium">Google</span>
        </button>
        <button 
          onClick={() => handleSocialLogin("github")}
          type="button" 
          className="h-12 flex items-center justify-center gap-2 border border-earth rounded-[4px] text-beige hover:bg-umber transition-colors"
        >
          <Icon icon="mdi:github" className="text-lg" />
          <span className="text-xs font-medium">GitHub</span>
        </button>
      </div>
    </>
  );
}
