import { useRef } from 'react';
import {
  Sparkles,
  SunMedium,
  Cog,
  Layers,
  Droplets,
  Scissors,
  FlaskConical,
  Gem,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { STORIES, type StoryIconKey } from '../data/stories';
import { useStore } from '../context/StoreContext';

const STORY_ICON_MAP: Record<StoryIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  lamp: SunMedium,
  drill: Cog,
  layers: Layers,
  droplet: Droplets,
  scissors: Scissors,
  beaker: FlaskConical,
  gem: Gem,
};

export function StoryBar() {
  const { setActiveStoryId } = useStore();
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
  };

  return (
    <section aria-label={`استوری‌های منتخب ${BRAND.persianName}`} className="py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto">
        <div className="overflow-x-auto no-scrollbar">
          {/* w-max + mx-auto centers the group when it fits, while keeping start/end 100% reachable when scrolling */}
          <div className="flex items-start gap-4 sm:gap-6 w-max mx-auto px-4 sm:px-6 pt-1 pb-2">
            {STORIES.map((story) => {
              const IconComponent = STORY_ICON_MAP[story.icon];
              return (
                <button
                  key={story.id}
                  ref={(el) => {
                    triggerRefs.current[story.id] = el;
                  }}
                  type="button"
                  data-story-trigger={story.id}
                  onClick={() => handleOpenStory(story.id)}
                  className="group flex flex-col items-center w-[76px] sm:w-[86px] shrink-0 focus:outline-none cursor-pointer"
                >
                  {/* Circular Story Frame with outer brand ring, soft inner gap, shadow, and centered icon */}
                  <div
                    dir="ltr"
                    className="relative flex items-center justify-center w-[72px] h-[72px] sm:w-[82px] sm:h-[82px] rounded-full p-[3px] ring-2 ring-[var(--brand-primary)] ring-offset-2 ring-offset-[var(--brand-background)] bg-[var(--brand-surface)] shadow-[0_6px_20px_rgba(194,66,118,0.22)] transition-transform duration-200 group-hover:scale-[1.03] group-focus-visible:ring-offset-4"
                  >
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-[#fde1f0] via-[#fbd2e9] to-[#f4b3d4] text-[#3d6318] flex items-center justify-center border border-[#efb7d6]">
                      <IconComponent
                        className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    {story.badge && (
                      <span
                        dir="rtl"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[var(--brand-primary)] text-white text-[10px] font-bold leading-none shadow-sm whitespace-nowrap"
                      >
                        {story.badge}
                      </span>
                    )}
                  </div>

                  <span className="mt-3 text-[11px] sm:text-xs font-medium text-[var(--brand-text)] text-center leading-tight line-clamp-1 w-full">
                    {story.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
