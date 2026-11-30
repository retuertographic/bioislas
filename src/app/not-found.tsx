import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site py-24 text-center md:py-32">
      <p className="eyebrow justify-center">Error 404</p>
      <h1 className="headline mt-4 text-4xl sm:text-5xl">Esta página no está en la carta</h1>
      <p className="mx-auto mt-5 max-w-md text-lg">La dirección no existe o ha cambiado. Te ayudamos a encontrar lo que buscas.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Volver al inicio</Link>
        <Link href="/proveedores/" className="btn btn-outline">Ver proveedores</Link>
      </div>
    </section>
  );
}
