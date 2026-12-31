"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ServiceIndex({ services }) {
  const [active, setActive] = useState(0);
  if (!services.length) return null;

  return (
    <section className="section wrap services" aria-labelledby="services-title">
      <h2 id="services-title">What we build</h2>
      <div className="services__body">
        <ul>
          {services.map((service, index) => (
            <li key={service.id} className={index === active ? "is-active" : ""}>
              <Link href={`/services/${service.id}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
                {service.image && <Image src={service.image} alt="" width={600} height={400} sizes="100vw" />}
                <span>{service.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="services__photo" aria-hidden="true">
          {services.map((service, index) => service.image && (
            <Image key={service.id} src={service.image} alt="" fill sizes="50vw" className={index === active ? "is-active" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
