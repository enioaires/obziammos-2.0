import {
  SearchIcon,
} from "lucide-react"

import NotificationMenu from "@/components/notification-menu"
import UserMenu from "@/components/user-menu"
import { Menu } from "@/components/menu"
import { Input } from "@/components/ui/input"

import { headers } from "next/headers";
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export async function Header() {

  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) {
    redirect('/login')
  }


  console.log(session.user)

  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex flex-1 items-center gap-2">
          {/* Mobile menu trigger - agora usando o componente Menu */}
          <Menu />
        </div>
        <div className="max-w-none *:w-full">
          {/* Search form */}
          <div className="relative">
            <Input
              className="peer h-8 ps-8 pe-2"
              placeholder="Buscar..."
              type="search"
            />
            <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-2 peer-disabled:opacity-50">
              <SearchIcon size={16} />
            </div>
          </div>
        </div>
        {/* Right side */}
        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="flex items-center gap-2">
            {/* Notification menu */}
            <NotificationMenu />
          </div>
          {/* User menu */}
          <UserMenu
            user={session.user}
          />
        </div>
      </div>
    </header>
  )
}