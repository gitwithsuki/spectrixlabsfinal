export type TeamMember = {
  name: string;
  role?: string;
  department: string;
  email?: string;
  github?: string;
  linkedin?: string;
  initials: string;
};

export const INSTITUTION = 'Bannari Amman Institute of Technology, Sathyamangalam';
export const EVENT = '';
export const CONTACT_EMAIL = 'sukirthanm.ec26@bitsathy.ac.in';

export const TEAM: TeamMember[] = [
  {
    name: 'Sukirthan M',
    department: 'ECE',
    email: 'sukirthanm.ec26@bitsathy.ac.in',
    github: 'https://github.com/sukirthanm',
    linkedin: 'https://www.linkedin.com/in/sukirthanm/',
    initials: 'SM',
  },
  {
    name: 'Ponkumar S S',
    department: 'ECE',
    email: 'ponkumarss.ec26@bitsathy.ac.in',
    github: 'https://github.com/ponkumar-ss',
    linkedin: 'https://www.linkedin.com/in/ponkumarss08072009',
    initials: 'PS',
  },
  {
    name: 'Shailesh Veerasigamani',
    department: 'ECE',
    email: 'shaileshveerasigamani.ec26@bitsathy.ac.in',
    github: 'https://github.com/shaileshveerasigamani',
    linkedin: 'https://www.linkedin.com/in/shailesh-veerasigamani',
    initials: 'SV',
  },
];

export const SOCIAL_LINKS: { label: string; href: string; icon: 'github' | 'linkedin' | 'twitter' }[] = [];

function trackCount(track: string): number {
  if (typeof window !== 'undefined' && window.SPECTRIX_LEVELS) {
    return window.SPECTRIX_LEVELS.filter((l) => l.track === track).length;
  }
  return track === 'analog' ? 7 : track === 'digital' ? 7 : 0;
}

function totalLevels(): number {
  if (typeof window !== 'undefined' && window.SPECTRIX_LEVELS) {
    return window.SPECTRIX_LEVELS.length;
  }
  return 14;
}

export const LAB_TRACKS = {
  analog: {
    label: 'Analog Electronics',
    href: '/analog/',
    levels: '1A → 2C',
    get count() {
      return trackCount('analog');
    },
  },
  digital: {
    label: 'Digital Electronics',
    href: '/digital/',
    levels: '1A → 2C',
    get count() {
      return trackCount('digital');
    },
  },
};

export const TOTAL_LEVELS = totalLevels();
