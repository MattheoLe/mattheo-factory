import { Check, Copy } from "lucide-react";

/**
 * Prompt block with a Copy button. Server component on purpose: the click is handled by one
 * delegated listener in <Deck> (`[data-copy]`), so it also works in the cloned presenter notes.
 */
export function CopyPrompt({ label, text }: { label: string; text: string }) {
  return (
    <div className="demo-prompt">
      <div className="demo-prompt-head">
        <span className="demo-prompt-label">{label}</span>
        <button type="button" className="demo-copy" data-copy={text}>
          <Copy aria-hidden="true" size={14} className="demo-copy-icon" />
          <Check aria-hidden="true" size={14} className="demo-copy-done" />
          <span className="demo-copy-idle">Copier</span>
          <span className="demo-copy-done">Copié</span>
        </button>
      </div>
      <p className="demo-prompt-text">{text}</p>
    </div>
  );
}
