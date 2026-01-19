import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { FlaskConical, LayoutDashboard, Network, Dna, Database } from 'lucide-react';

const navItems = [
  { path: '/', label: 'My Data', icon: Database },
  { path: '/topics', label: 'Topic Modeling', icon: Network },
  { path: '/analyze', label: 'Analyze Incident', icon: FlaskConical },
];

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-xl group-hover:shadow-primary/40 transition-shadow duration-300">
                <Dna className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-primary to-accent opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-300 rounded-xl" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-foreground">
                Bio<span className="text-gradient">Logix</span>
              </h1>
              <p className="text-xs text-muted-foreground -mt-0.5">Biosafety Analytics</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Status Indicator */}
          <div className="hidden md:flex items-center gap-2 text-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-status-success/10 border border-status-success/20">
              <div className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
              <span className="text-status-success font-medium">System Active</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
