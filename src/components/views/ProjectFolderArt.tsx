import React from 'react';
import { WindowRoute } from '../../types/sur';

interface ProjectFolderArtProps {
  projectId: WindowRoute;
  title: string;
}

export const ProjectFolderArt: React.FC<ProjectFolderArtProps> = ({
  projectId,
  title,
}) => {
  const commonClass =
    'w-full aspect-[16/10] block group-hover:scale-[1.03] transition-transform duration-surface-enter ease-surface-enter';

  switch (projectId) {
    case 'project-01':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#F0E8D3" />
          <path d="M0 156 C80 144, 160 172, 240 152 C275 143, 300 146, 320 150" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 170 C90 158, 175 184, 255 166 C285 159, 305 162, 320 165" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M0 44 C70 52, 130 30, 210 38 C265 44, 295 36, 320 32" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.65" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#4F6234" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#677B4B" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FAFFE9" strokeOpacity="0.2" strokeWidth="1" />
          <path d="M138 114 H182 C182 127 173 136 160 136 C147 136 138 127 138 114 Z" stroke="#FFF9ED" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="147" y1="141" x2="173" y2="141" stroke="#FFF9ED" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M167 114 L179 94" stroke="#FFF9ED" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M144 92 L146 98 L152 100 L146 102 L144 108 L142 102 L136 100 L142 98 Z" fill="#FFF9ED" />
        </svg>
      );
    case 'project-02':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#EAE2CD" />
          <circle cx="268" cy="40" r="18" stroke="#D5C5A3" strokeWidth="1" opacity="0.8" />
          <path d="M0 152 C75 164, 155 140, 235 156 C270 163, 298 158, 320 152" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 166 C85 176, 165 154, 245 168 C275 174, 302 170, 320 165" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.65" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#7D6543" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#9E8259" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M135 117 H185 C185 130 174 139 160 139 C146 139 135 130 135 117 Z" stroke="#FFF9ED" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="151" cy="109" rx="9" ry="6" transform="rotate(-18 151 109)" stroke="#FFF9ED" strokeWidth="2" />
          <ellipse cx="168" cy="107" rx="9" ry="6" transform="rotate(14 168 107)" stroke="#FFF9ED" strokeWidth="2" />
          <path d="M148 93 C154 88, 166 88, 172 93" stroke="#FFF9ED" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'project-03':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#F0E8D3" />
          <path d="M0 40 C85 28, 165 54, 245 36 C280 28, 302 32, 320 36" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 162 C95 148, 185 174, 260 156 C288 150, 306 154, 320 158" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#31484B" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#466366" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="132" y="92" width="56" height="40" rx="4" stroke="#FFF9ED" strokeWidth="2.2" />
          <polygon points="155,104 155,120 169,112" fill="#FFF9ED" />
          <line x1="146" y1="139" x2="174" y2="139" stroke="#FFF9ED" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'project-04':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#EAE2CD" />
          <path d="M0 150 C65 138, 135 162, 215 148 C260 140, 295 144, 320 148" stroke="#D5C5A3" strokeWidth="1" />
          <circle cx="52" cy="46" r="16" stroke="#D5C5A3" strokeWidth="1" opacity="0.75" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#763022" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#98412F" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M138 118 A22 22 0 0 1 182 118" stroke="#FFF9ED" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="132" y1="124" x2="188" y2="124" stroke="#FFF9ED" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="160" cy="112" rx="7" ry="10" transform="rotate(20 160 112)" fill="#98412F" stroke="#FFF9ED" strokeWidth="2" />
          <path d="M160 88 V83 M143 94 L139 90 M177 94 L181 90" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M144 133 H176" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'project-05':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#F0E8D3" />
          <path d="M0 154 C85 142, 165 166, 245 148 C275 142, 300 144, 320 148" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 36 C90 48, 175 28, 255 40 C282 44, 305 40, 320 36" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#4F6234" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#677B4B" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FAFFE9" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="132" y="90" width="56" height="44" rx="4" stroke="#FFF9ED" strokeWidth="2.2" />
          <line x1="132" y1="100" x2="188" y2="100" stroke="#FFF9ED" strokeWidth="1.8" />
          <path d="M144 123 L160 109 L176 123" stroke="#FFF9ED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="126" x2="180" y2="126" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'project-06':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#EAE2CD" />
          <path d="M0 158 C70 144, 150 170, 230 152 C270 144, 298 148, 320 152" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 44 C85 34, 175 56, 255 40 C282 34, 304 38, 320 42" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#31484B" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#466366" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="132" y="90" width="56" height="44" rx="4" stroke="#FFF9ED" strokeWidth="2.2" />
          <line x1="143" y1="124" x2="143" y2="112" stroke="#FFF9ED" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="152" y1="124" x2="152" y2="103" stroke="#FFF9ED" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="161" y1="124" x2="161" y2="116" stroke="#FFF9ED" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="174" cy="110" r="7" stroke="#FFF9ED" strokeWidth="2" />
          <path d="M174 103 V110 H181" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'project-07':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#F0E8D3" />
          <path d="M0 152 C75 162, 165 138, 245 154 C275 160, 300 156, 320 150" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 166 C90 174, 175 150, 255 166 C282 172, 304 168, 320 164" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.65" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#3C4631" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#4F6234" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FAFFE9" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="160" cy="112" r="22" stroke="#FFF9ED" strokeWidth="1.8" />
          <circle cx="160" cy="112" r="14" stroke="#FFF9ED" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="160" y1="84" x2="160" y2="140" stroke="#FFF9ED" strokeWidth="1.4" />
          <line x1="132" y1="112" x2="188" y2="112" stroke="#FFF9ED" strokeWidth="1.4" />
          <polygon points="160,96 164,112 160,128 156,112" fill="#FFF9ED" />
        </svg>
      );
    case 'project-08':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#EAE2CD" />
          <path d="M0 42 C75 30, 160 54, 240 36 C276 28, 302 32, 320 36" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 158 C88 146, 172 172, 252 154 C282 148, 304 150, 320 154" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#763022" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#98412F" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M136 96 L154 128 L172 96" stroke="#FFF9ED" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M162 118 L184 118" stroke="#FFF9ED" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M168 108 L186 108" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
          <circle cx="177" cy="128" r="3" fill="#FFF9ED" />
        </svg>
      );
    case 'project-09':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#F0E8D3" />
          <path d="M0 156 C85 144, 165 170, 245 152 C278 145, 302 148, 320 152" stroke="#D5C5A3" strokeWidth="1" />
          <circle cx="268" cy="154" r="16" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#7D6543" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#9E8259" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M144 134 L148 106 L160 90 L166 96 L180 106 L176 114 L164 114 L160 134 Z" stroke="#FFF9ED" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="153" y1="106" x2="164" y2="114" stroke="#FFF9ED" strokeWidth="1.6" />
          <line x1="160" y1="90" x2="156" y2="105" stroke="#FFF9ED" strokeWidth="1.6" />
        </svg>
      );
    case 'project-10':
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#EAE2CD" />
          <path d="M0 38 C75 48, 155 26, 235 42 C270 49, 298 44, 320 38" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 164 C85 152, 165 176, 245 160 C278 154, 302 156, 320 160" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.7" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#31484B" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#466366" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FFF9ED" strokeOpacity="0.2" strokeWidth="1" />
          <path d="M138 92 H160 V134 H138 V92 Z" stroke="#FFF9ED" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M160 92 L182 96 V138 L160 134" stroke="#FFF9ED" strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="149" cy="107" r="4" stroke="#FFF9ED" strokeWidth="1.8" />
          <line x1="143" y1="120" x2="155" y2="120" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="166" y1="108" x2="176" y2="110" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="166" y1="118" x2="176" y2="120" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'project-11':
    default:
      return (
        <svg
          viewBox="0 0 320 200"
          className={commonClass}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Carpeta ilustrada ${title}`}
        >
          <rect width="320" height="200" fill="#F0E8D3" />
          <path d="M0 154 C80 142, 160 168, 240 150 C275 142, 300 145, 320 150" stroke="#D5C5A3" strokeWidth="1" />
          <path d="M0 44 C70 52, 130 30, 210 38 C265 44, 295 36, 320 32" stroke="#D5C5A3" strokeWidth="0.9" opacity="0.65" />
          <path d="M74 52 C74 47.5817 77.5817 44 82 44 H134 L148 58 H238 C242.418 58 246 61.5817 246 66 V76 H74 V52 Z" fill="#4F6234" />
          <rect x="74" y="64" width="172" height="96" rx="8" fill="#677B4B" />
          <line x1="86" y1="74" x2="234" y2="74" stroke="#FAFFE9" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="136" y="96" width="24" height="36" rx="2" stroke="#FFF9ED" strokeWidth="2" />
          <rect x="158" y="90" width="26" height="38" rx="2" fill="#677B4B" stroke="#FFF9ED" strokeWidth="2.1" />
          <circle cx="171" cy="105" r="4.5" stroke="#FFF9ED" strokeWidth="1.8" />
          <path d="M171 97 V99 M171 111 V113 M163 105 H165 M177 105 H179" stroke="#FFF9ED" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="165" y1="119" x2="177" y2="119" stroke="#FFF9ED" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
};
