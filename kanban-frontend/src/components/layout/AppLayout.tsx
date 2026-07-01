import { useState } from "react"
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom"
import { LayoutGrid, KanbanSquare, LogOut, User as UserIcon, ChevronDown, Users } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { Avatar } from "@/components/ui/Avatar"
import { cn } from "@/lib/cn"

const navItems = [
  { to: "/", label: "Kanban", icon: KanbanSquare, end: true },
  { to: "/boards", label: "Boards", icon: LayoutGrid },
  { to: "/users", label: "Usuários", icon: Users },
]

export function AppLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    await signOut()
    navigate("/login", { replace: true })
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 font-semibold text-foreground">
            <KanbanSquare className="h-5 w-5 text-primary" />
            Kanban
          </Link>
          <nav className="flex items-center gap-1">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-secondary",
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Menu de perfil */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-secondary"
          >
            <Avatar name={user?.name} src={user?.avatar_url} size={32} />
            <span className="hidden text-sm font-medium text-foreground sm:block">
              {user?.name ?? "Minha conta"}
            </span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-md border border-border bg-card shadow-lg">
                <Link
                  to="/perfil"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-secondary"
                >
                  <UserIcon className="h-4 w-4" /> Meu perfil
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-secondary"
                >
                  <LogOut className="h-4 w-4" /> Sair
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
