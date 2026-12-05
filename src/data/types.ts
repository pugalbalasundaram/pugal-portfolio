export interface Education { degree: string; institution?: string; years: string; value: number; decimals: number; suffix: string; label: string }
export interface Project { id: string; name: string; category: string; subtitle?: string; overview: string; motivation: string; approach: string; workflow: string[]; technologies: string[]; features: string[]; github?: string; live?: string }
export interface Experience { company: string; role: string; summary: string; areas: string[] }
export interface SkillCategory { id: string; title: string; description: string; hint: string; accent: string; technologies: string[] }
export interface Achievement { id: string; title: string; description: string; accent: string }
