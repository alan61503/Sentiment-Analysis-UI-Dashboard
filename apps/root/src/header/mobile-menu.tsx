import React from 'react';

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}): React.JSX.Element {
  return (
    <div
      className={`fixed top-0 inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden${open ? '' : ' hidden'}`}
      id="mobile-menu"
    >
      <div className="fixed inset-y-0 top-0 right-0 w-full min-h-svh max-w-xs bg-background p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <a className="flex items-center gap-2" href="/" onClick={onClose}>
            <img
              alt="Logo"
              className="rounded"
              height="32"
              src="/abstract-geometric-logo.png"
              width="32"
            />
            <span className="text-xl font-bold">Company</span>
          </a>
          <button
            className="inline-flex h-9 items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            id="close-mobile-menu"
            onClick={onClose}
            type="button"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              height="24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav className="mt-6 flex flex-col gap-4">
          <a
            className="text-base font-medium hover:text-primary"
            href="#dataset-input"
            onClick={onClose}
          >
            Dataset Input
          </a>
          <a
            className="text-base font-medium hover:text-primary"
            href="#model-process"
            onClick={onClose}
          >
            Process
          </a>
          <a
            className="text-base font-medium hover:text-primary"
            href="#accuracy-graphs"
            onClick={onClose}
          >
            Accuracy Graphs
          </a>
          <a
            className="text-base font-medium hover:text-primary"
            href="#model-comparison"
            onClick={onClose}
          >
            Comparison
          </a>
          <div className="mt-4 flex flex-col gap-2">
            <a
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
              href="#dataset-input"
              onClick={onClose}
            >
              Run Mock Analysis
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
