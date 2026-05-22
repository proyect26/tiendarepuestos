import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyButton from "@/components/BuyButton";

export default async function BrandDetailsPage({ params }: { params: { id: string } }) {
  const brandId = parseInt(params.id, 10);
  
  if (isNaN(brandId)) {
    notFound();
  }

  const brand = await prisma.brand.findUnique({
    where: { id: brandId },
    include: {
      models: {
        include: {
          products: {
            include: { category: true }
          }
        }
      }
    }
  });

  if (!brand) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <Link href="/brands" className="text-blue-600 hover:underline text-sm mb-4 inline-flex items-center gap-2">
          <span>←</span> Volver a Marcas
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Repuestos para {brand.name}</h1>
        <p className="text-gray-600 mt-2">Selecciona un modelo para ver sus repuestos.</p>
      </div>

      <div className="space-y-12">
        {brand.models.map(model => (
          <div key={model.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b">{model.name}</h2>
            
            {model.products.length === 0 ? (
              <p className="text-gray-500 italic">No hay repuestos disponibles para este modelo por el momento.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {model.products.map(product => (
                  <div key={product.id} className="border border-gray-200 rounded-lg p-4 flex flex-col hover:border-blue-300 transition-colors">
                    <span className="text-xs text-blue-600 font-semibold mb-1">{product.category.name}</span>
                    <h3 className="font-bold text-gray-900 text-sm mb-2">{product.name}</h3>
                    <p className="text-xs text-gray-500 mb-4 line-clamp-2">{product.description}</p>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="text-lg font-black text-gray-900">${product.price.toFixed(2)}</span>
                      <BuyButton productId={product.id} price={product.price} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}