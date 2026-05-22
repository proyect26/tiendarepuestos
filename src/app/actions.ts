"use server";

import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

/**
 * Registra un nuevo usuario con validación simple.
 */
export async function registerUser(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      return { error: "Email y contraseña son obligatorios" };
    }

    // Verificación simple de longitud de contraseña
    if (password.length < 3) {
      return { error: "La contraseña debe tener al menos 3 caracteres" };
    }

    // Verificar si el cliente de prisma y el modelo user existen
    if (!prisma || !prisma.user) {
      console.error("Prisma o el modelo User no están inicializados");
      return { error: "Error interno del servidor: Base de datos no disponible" };
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return { error: "El correo ya está registrado" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Error en registerUser:", error);
    return { error: "No se pudo crear la cuenta. Inténtalo de nuevo." };
  }
}

/**
 * Crea una orden de compra vinculada al usuario logeado.
 */
export async function createOrder(productId: number, price: number) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return { error: "Debes estar logeado para comprar" };
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return { error: "Usuario no encontrado" };
    }

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        total: price,
        status: "COMPLETADO",
        items: {
          create: {
            productId: productId,
            quantity: 1,
            price: price,
          }
        }
      }
    });

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error("Error en createOrder:", error);
    return { error: "No se pudo procesar la compra." };
  }
}
