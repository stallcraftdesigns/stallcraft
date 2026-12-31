import Loop from "./Loop";

// Each page opens on its own rendered 3D scene.
export default function PageHead({ title, scene, children }) {
  return (
    <div className={`pagehead ${scene ? "stage" : ""}`}>
      {scene && <Loop name={scene} priority />}
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
