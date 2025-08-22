import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export function useAuth() {
  const router = useRouter()

  const signIn = async (email: string, password: string) => {
    const result = await authClient.signIn.email(
      { email, password },
      {
        onSuccess: () => {
          toast.success("Login realizado com sucesso!")
          router.push("/")
        },
        onError: (ctx) => {
          toast.error(ctx.error.message || "Erro ao fazer login")
        }
      }
    )
    return result
  }

  const signUp = async (data: {
    name: string;
    username: string;
    email: string;
    password: string;
  }) => {
    const result = await authClient.signUp.email(data, {
      onSuccess: () => {
        toast.success("Conta criada com sucesso!")
        router.push("/")
      },
      onError: (ctx) => {
        toast.error(ctx.error.message || "Erro ao criar conta")
      }
    })
    return result
  }

  const logout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logout realizado")
          router.push("/login")
        }
      }
    })
  }

  const turnAdmin = async (id: string) => {
    await authClient.admin.setRole({
      userId: id,
      role: "admin", // required
      fetchOptions: {
        onSuccess: () => {
          toast.success("Perfil atualizado com sucesso!")
        },
        onError: (ctx) => {
          toast.error(ctx.error.message || "Erro ao atualizar perfil")
        }
      }
    });
  }

  const isAdmin = () => {
    const session = authClient.useSession()
    if (session?.data?.user?.role === "admin") {
      return true
    }
    return false
  }

  return {
    signIn,
    signUp,
    signOut: logout,
    session: authClient.useSession(),
    turnAdmin,
    isAdmin
  }
}