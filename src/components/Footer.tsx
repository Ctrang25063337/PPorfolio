import React from 'react';
import { PageRoute, ProfileData } from '../types';

interface FooterProps {
  profile: ProfileData;
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onNavigate }) => {
  return (
    <footer className="relative z-10 border-t border-[#DCD7CD] dark:border-[#2C353C] mt-24 md:mt-32">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-10 md:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-[#262626] dark:text-[#EAE6DF]">
            {profile.name}
          </p>
          <p className="text-xs text-[#5E5C58] dark:text-[#A8A39A]">
            {profile.courseName} · {profile.semester}
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#5E5C58] dark:text-[#A8A39A] no-print">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="brush-link hover:text-[#262626] dark:hover:text-[#EAE6DF] cursor-pointer whitespace-nowrap"
          >
            Giới thiệu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="brush-link hover:text-[#262626] dark:hover:text-[#EAE6DF] cursor-pointer whitespace-nowrap"
          >
            Dự án (1.4 – 6.4)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reflection')}
            className="brush-link hover:text-[#262626] dark:hover:text-[#EAE6DF] cursor-pointer whitespace-nowrap"
          >
            Tổng kết
          </button>
        </div>
      </div>
    </footer>
  );
};
