import { personal } from '@/data/personal';

export default function Footer() {
  return (
    <footer>
      <div>Designed &amp; Developed by {personal.name}.</div>
      <div className="fl">
        <a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${personal.email}`}>Email</a>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
