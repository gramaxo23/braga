import React, { createContext, useContext } from 'react';

interface NavigationContextValue {
  currentPath: string;
  navigate: (to: string) => void;
}

const NavigationContext = createContext<NavigationContextValue>({
  currentPath: '/',
  navigate: () => {},
});

export const NavigationProvider: React.FC<{
  currentPath: string;
  navigate: (to: string) => void;
  children: React.ReactNode;
}> = ({ currentPath, navigate, children }) => (
  <NavigationContext.Provider value={{ currentPath, navigate }}>
    {children}
  </NavigationContext.Provider>
);

export function useNavigation(): NavigationContextValue {
  return useContext(NavigationContext);
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const AppLink: React.FC<AppLinkProps> = ({ href, onClick, children, ...rest }) => {
  const { navigate } = useNavigation();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('#')
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
