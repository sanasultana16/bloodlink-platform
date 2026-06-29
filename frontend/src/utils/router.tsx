import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface RouterContextType {
  path: string;
  params: Record<string, string>;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextType>({
  path: '/',
  params: {},
  navigate: () => {},
});

export function HashRouter({ children }: { children: ReactNode }) {
  const getPath = () => {
    const hash = window.location.hash.slice(1) || '/';
    return hash.split('?')[0];
  };

  const [path, setPath] = useState(getPath);
  const [params] = useState<Record<string, string>>({});

  useEffect(() => {
    const handler = () => setPath(getPath());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = useCallback((to: string) => {
    window.location.hash = to;
    setPath(to);
  }, []);

  return (
    <RouterContext.Provider value={{ path, params, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function useNavigate() {
  const { navigate } = useContext(RouterContext);
  return navigate;
}

export function Link({ to, children, className, onClick }: { to: string; children: ReactNode; className?: string; onClick?: () => void }) {
  const { navigate } = useContext(RouterContext);
  const handleClick = (e: React.MouseEvent) => {
    if (to.startsWith('#')) return; // anchor links
    e.preventDefault();
    navigate(to);
    onClick?.();
  };
  if (to.startsWith('#')) {
    return <a href={to} className={className} onClick={onClick}>{children}</a>;
  }
  return (
    <a href={`#${to}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}

export function NavLink({ to, children, className, activeClassName, end, onClick }: {
  to: string; children: ReactNode | ((props: { isActive: boolean }) => ReactNode);
  className?: string; activeClassName?: string; end?: boolean; onClick?: () => void;
}) {
  const { path, navigate } = useContext(RouterContext);
  const isActive = end ? path === to : path.startsWith(to);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
    onClick?.();
  };

  const resolvedClass = typeof className === 'string'
    ? `${className} ${isActive ? (activeClassName || 'active') : ''}`.trim()
    : isActive ? (activeClassName || 'active') : '';

  return (
    <a href={`#${to}`} className={resolvedClass} onClick={handleClick}>
      {typeof children === 'function' ? children({ isActive }) : children}
    </a>
  );
}

// Route matching
function matchPath(pattern: string, path: string) {
  if (pattern === '*') return true;
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);

  if (!pattern.includes('*') && patternParts.length !== pathParts.length) return false;

  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i] === '*') return true;
    if (patternParts[i].startsWith(':')) continue;
    if (patternParts[i] !== pathParts[i]) return false;
  }
  return true;
}

interface RouteProps {
  path?: string;
  index?: boolean;
  element: ReactNode;
}

interface RoutesProps {
  children: ReactNode;
  basePath?: string;
}

export function Routes({ children, basePath = '' }: RoutesProps) {
  const { path } = useContext(RouterContext);
  const relativePath = basePath ? path.replace(basePath, '') || '/' : path;

  const routes: RouteProps[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child)) {
      routes.push(child.props as RouteProps);
    }
  });

  for (const route of routes) {
    if (route.index && (relativePath === '/' || relativePath === '')) {
      return <>{route.element}</>;
    }
    if (route.path === '*') {
      return <>{route.element}</>;
    }
    if (route.path && matchPath(route.path, relativePath)) {
      return <>{route.element}</>;
    }
  }
  return null;
}

export function Route({ element }: RouteProps) {
  return <>{element}</>;
}

export function Navigate({ to }: { to: string }) {
  const { navigate } = useContext(RouterContext);
  useEffect(() => { navigate(to); }, [to]);
  return null;
}

export function Outlet({ context }: { context?: unknown }) {
  return null;
}
