import { CREATOR_URL, TRADEMARK_OWNER } from "../lib/brand";

interface ContlasLinkProps {
  className?: string;
}

/** Links Contlas Inc. to the official creator site in copyright notices. */
export function ContlasLink({ className = "hover:text-slate-300" }: ContlasLinkProps) {
  return (
    <a href={CREATOR_URL} target="_blank" rel="noreferrer" className={className}>
      {TRADEMARK_OWNER}
    </a>
  );
}
