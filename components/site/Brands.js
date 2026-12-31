import Image from "next/image";

export default function Brands({ brands }) {
  if (!brands.length) return null;
  return (
    <section className="section wrap brands" aria-labelledby="brands-title">
      <h2 id="brands-title">Brands we have built for</h2>
      <ul>
        {brands.map((brand) => (
          <li key={brand.id}><Image src={brand.image} alt={brand.title} width={250} height={150} sizes="200px" /></li>
        ))}
      </ul>
    </section>
  );
}
