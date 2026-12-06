"use client";
// The bar over a package breakdown: who it is for, and a PDF.

export default function Toolbar({ client }: { client: string }) {
  return (
    <div className="fzp-bar">
      <div className="fzp-bar-in">
        <p>
          <b>FZY</b>
          <span>Packages for {client}</span>
        </p>
        <div className="fzp-bar-btns">
          <button type="button" className="fzp-btn fzp-btn-quiet" onClick={() => window.print()} aria-label="Print or save as PDF">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
              <path d="M7 14h10v7H7z" />
            </svg>
            <span>Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
