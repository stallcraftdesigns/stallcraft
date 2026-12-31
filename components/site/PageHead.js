import Image from "next/image";

export default function PageHead({ title, children }) {
  return (
    <div className="pagehead">
      <div className="pagehead__photo">
        <Image src="/brand/stall-mccormick.jpg" alt="" fill priority sizes="(min-width: 900px) 50vw, 100vw" />
      </div>
      <svg className="wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="sweep-orange" d="M0 0H64C80 34 76 72 54 100H0Z" />
        <path className="sweep-ink" d="M0 0H64C76 34 73 72 54 100H0Z" />
        <path className="sweep-hall" d="M0 0H62C74 34 71 72 52 100H0Z" />
      </svg>
      <svg className="tall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="sweep-orange" d="M0 0H100V20C70 78 30 82 0 50Z" />
        <path className="sweep-ink" d="M0 0H100V20C70 66 30 70 0 50Z" />
        <path className="sweep-hall" d="M0 0H100V14C70 60 30 64 0 44Z" />
      </svg>
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
