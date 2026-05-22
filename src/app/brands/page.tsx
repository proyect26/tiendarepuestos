import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function BrandsPage() {
  const brands = await prisma.brand.findMany({
    include: {
      _count: {
        select: { models: true }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 border-b pb-4">Todas las Marcas</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {brands.map((brand) => (
          <Link 
            key={brand.id} 
            href={`/brands/${brand.id}`}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center flex flex-col justify-center items-center h-32"
          >
            <div className="text-2xl font-bold text-gray-800">{brand.name}</div>
            <div className="text-sm text-gray-500 mt-2">{brand._count.models} Modelos disponibles</div>
          </Link>
        ))}
      </div>
    </div>
  );
}