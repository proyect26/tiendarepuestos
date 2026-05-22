import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function HistoryPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/auth/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      orders: {
        include: {
          items: {
            include: { product: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!user) return <div>Usuario no encontrado</div>;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 border-b pb-4">Mi Historial de Compras</h1>
      
      {user.orders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500">Aún no has realizado ninguna compra.</p>
          <Link href="/" className="text-blue-600 font-bold hover:underline mt-4 inline-block">Ir a la tienda</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {user.orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 flex justify-between items-center border-b border-gray-100">
                <div>
                  <span className="text-sm text-gray-500 block">ID DE PEDIDO</span>
                  <span className="font-mono text-sm font-bold text-gray-700">{order.id}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm text-gray-500 block">FECHA</span>
                  <span className="font-bold text-gray-700">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="p-6">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 border-b">
                      <th className="pb-3">Producto</th>
                      <th className="pb-3 text-center">Cant.</th>
                      <th className="pb-3 text-right">Precio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item) => (
                      <tr key={item.id} className="border-b last:border-0">
                        <td className="py-4 font-medium text-gray-800">{item.product.name}</td>
                        <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                        <td className="py-4 text-right font-bold text-gray-900">${item.price.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-blue-50 px-6 py-4 flex justify-between items-center">
                <span className="font-bold text-blue-800 uppercase text-sm tracking-wider">Estado: {order.status}</span>
                <span className="text-2xl font-black text-blue-900">Total: ${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}