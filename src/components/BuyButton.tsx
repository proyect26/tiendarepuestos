"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { createOrder } from "@/app/actions";
import { useState } from "react";

export default function BuyButton({ productId, price }: { productId: number, price: number }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleBuy = async () => {
    if (!session) {
      alert("⚠️ Debes iniciar sesión primero para comprar repuestos.");
      router.push("/auth/login");
      return;
    }

    setLoading(true);
    try {
      const result = await createOrder(productId, price);
      if (result.success) {
        alert("✅ ¡Compra registrada con éxito! Puedes verla en tu historial.");
        router.push("/history");
      } else {
        alert("❌ Error: " + result.error);
      }
    } catch (e) {
      alert("❌ Ocurrió un error al procesar la compra.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuy}
      disabled={loading}
      className={`${
        loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
      } text-white px-3 py-1 rounded text-xs font-semibold transition-colors`}
    >
      {loading ? "Procesando..." : "Comprar"}
    </button>
  );
}