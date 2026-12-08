import { ArrowDownToLine } from 'lucide-react';
import { portfolio } from '../../content/portfolio';

export function ResumeLink({ className = '' }: { className?: string }) {
  return (
    <a
      className={`resume-link ${className}`}
      href={portfolio.resume.url}
      download={portfolio.resume.filename}
    >
      <span>Résumé</span>
      <ArrowDownToLine size={15} aria-hidden="true" strokeWidth={1.5} />
    </a>
  );
}
