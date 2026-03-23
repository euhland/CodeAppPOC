import { Outlet, NavLink } from "react-router-dom"

type LayoutProps = { showHeader?: boolean }

export default function Layout({ showHeader = true }: LayoutProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-muted/20">
      {showHeader && (
        <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-8">
              <span className="text-sm font-semibold tracking-[0.18em] uppercase">
                Code App POC
              </span>
              <nav className="flex items-center gap-4">
                <NavLink
                  to="/"
                  end
                className={({ isActive }) =>
                    `text-sm text-muted-foreground hover:text-foreground ${isActive ? "text-foreground font-medium" : ""}`
                }
                >
                  Home
                </NavLink>
              </nav>
            </div>
          </div>
        </header>
      )}

      <main className="flex flex-1">
        <div className="mx-auto flex w-full max-w-7xl flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
