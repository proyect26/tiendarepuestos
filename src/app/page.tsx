import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const brands = await prisma.brand.findMany({
    include: {
      _count: {
        select: { models: true }
      }
    }
  });

  const latestProducts = await prisma.product.findMany({
    take: 8,
    orderBy: { createdAt: 'desc' },
    include: {
      model: { include: { brand: true } },
      category: true,
    }
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-white rounded-2xl shadow-sm p-8 text-center border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Repuestos Originales para tu Android</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Pantallas, baterías, cámaras y más. Encuentra la pieza exacta que necesitas clasificada por marca y modelo.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/brands" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            Explorar por Marca
          </Link>
          <Link href="#latest" className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors">
            Ver Novedades
          </Link>
        </div>
      </section>

      {/* Brands Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-2">Marcas Populares</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {brands.map((brand) => (
            <Link 
              key={brand.id} 
              href={`/brands/${brand.id}`}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center"
            >
              <div className="text-xl font-bold text-gray-800">{brand.name}</div>
              <div className="text-sm text-gray-500 mt-2">{brand._count.models} Modelos</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Products Section */}
      <section id="latest">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-2">Recién Llegados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {latestProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-48 bg-gray-100 flex items-center justify-center p-4">
                {/* Placeholder image */}
                <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="p-4 flex-grow flex flex-col">
                <div className="text-xs text-blue-600 font-semibold mb-1">{product.category.name}</div>
                <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                <div className="text-sm text-gray-500 mb-4">{product.model.brand.name} {product.model.name}</div>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</span>
                  <button className="bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1 rounded-md text-sm font-semibold transition-colors">
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}