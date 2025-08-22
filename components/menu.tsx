"use client"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { MenuIcon } from "lucide-react"

type MenuProps = {
  // Você pode adicionar props aqui se necessário no futuro
};

function Menu({ }: MenuProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          className="group size-8"
          variant="ghost"
          size="icon"
          aria-label="Open menu"
        >
          <MenuIcon className="size-6" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[320px]" side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        {/* Aqui você pode adicionar o conteúdo do menu */}
        <div className="mt-4 px-4">
          <p>Conteúdo do menu aqui...</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export { Menu };