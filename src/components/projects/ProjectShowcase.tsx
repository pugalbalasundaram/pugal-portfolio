'use client';
import { Fragment, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import Tilt from '@/components/ui/Tilt';
import VisualFrame from '@/components/ui/VisualFrame';
import { projectVisuals } from '@/components/visuals';
import type { Project } from '@/data/types';

/** One full-width case study. Layout alternates left/right via CSS (:nth-child). */
export default function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const Visual = projectVisuals[project.id];
  const panelId = `features-${project.id}`;
  return (
    <Reveal as="article" className="cs">
      <Tilt className="csv"><VisualFrame className="vf"><Visual /></VisualFrame></Tilt>
      <div className="cst">
        <span className="num">Project {String(index + 1).padStart(2, '0')}</span>
        <div className="cat">{project.category}</div>
        <h3>{project.name}</h3>
        {project.subtitle && <div className="m" style={{ marginBottom: 8 }}>{project.subtitle}</div>}
        <p>{project.overview}</p>
        <h4>Motivation</h4><p>{project.motivation}</p>
        <h4>Technical approach</h4><p>{project.approach}</p>
        <h4>Workflow</h4>
        <div className="flow">
          {project.workflow.map((w, j) => (<Fragment key={w}>{j > 0 && <i />}<b>{w}</b></Fragment>))}
        </div>
        <div className="tags">{project.technologies.map((t) => <span key={t}>{t}</span>)}</div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id={panelId} className="more open" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
              <h4>Key features</h4>
              <ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="row">
          <button type="button" className="btn tg" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
            {open ? 'Hide features' : 'Key features'}
          </button>
          {project.github && <a className="btn" href={project.github} target="_blank" rel="noopener noreferrer">View on GitHub</a>}
          {project.live && <a className="btn" href={project.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
        </div>
      </div>
    </Reveal>
  );
}
