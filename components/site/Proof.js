import Image from "next/image";
import Loop from "./Loop";

// The stall in the photo, modelled in 3D so visitors can see it from more than one side.
export default function Proof() {
  return (
    <section className="proof stage" aria-labelledby="proof-title">
      <Loop name="turntable" />
      <div className="wrap">
        <h2 id="proof-title">Built for McCormick and Bajoria Foods</h2>
        <p>Two names on one ring, and an arch at each entrance to pull people in from the aisle. The photo is the stall on the show floor. The model is the same stall, drawn again so you can look around it.</p>
        <Image src="/brand/stall-mccormick.jpg" alt="The McCormick and Bajoria Foods stall on the show floor, with a round canopy and two white arches" width={1600} height={1200} sizes="(min-width: 900px) 22rem, 80vw" data-sweep />
      </div>
    </section>
  );
}
