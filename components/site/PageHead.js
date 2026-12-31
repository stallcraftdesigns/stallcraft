import PageArt from "./PageArt";

// Each page gets its own drawing and its own floor colour.
export default function PageHead({ title, art, tone = "hall", children }) {
  return (
    <div className={`pagehead pagehead--${tone} ${art ? "has-art" : ""}`}>
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          {children && <p>{children}</p>}
        </div>
        {art && <PageArt name={art} />}
      </div>
    </div>
  );
}
