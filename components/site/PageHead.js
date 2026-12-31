import Loop from "./Loop";

// Each page opens on its own rendered 3D scene. `dark` is for scenes lit at night.
export default function PageHead({ title, scene, dark = false, children }) {
  return (
    <div className={`pagehead ${scene ? "stage" : ""} ${dark ? "is-dark" : ""}`}>
      {scene && <Loop name={scene} priority />}
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
