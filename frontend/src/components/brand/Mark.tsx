type MarkProps = {
  className?: string;
};

const Mark = ({ className = "h-8 w-8" }: MarkProps) => {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="45" height="45" rx="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M24 7.5 28.4 19.6 40.5 24 28.4 28.4 24 40.5 19.6 28.4 7.5 24 19.6 19.6Z"
        fill="currentColor"
      />
      <circle cx="24" cy="24" r="3.1" className="fill-background" />
    </svg>
  );
};

export default Mark;
