import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Badge, Button } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';

interface NavItem {
  to: string;
  label: string;
  writeOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/cargas', label: 'Cargas' },
  { to: '/cargas/nova', label: 'Nova Carga', writeOnly: true },
  { to: '/produtos', label: 'Produtos Químicos' },
  { to: '/admin/cargas', label: 'Administração', writeOnly: true },
];

const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  padding: 1.4rem 2.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

const BrandTitle = styled.span`
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.04rem;
`;

const MenuToggle = styled.button`
  display: none;
  background: none;
  border: 0.1rem solid rgba(255, 255, 255, 0.35);
  border-radius: ${({ theme }) => theme.radii.sm};
  color: #ffffff;
  padding: 0.4rem 0.8rem;
  font-size: 1.4rem;
  cursor: pointer;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: inline-flex;
  }
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.8rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const MobileNav = styled.nav<{ $open: boolean }>`
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    flex-direction: column;
    gap: 0.8rem;
    padding: 1.2rem 2.4rem;
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }
`;

const StyledNavLink = styled(NavLink)`
  padding: 0.8rem 1.2rem;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 1.4rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }

  &.active {
    background-color: rgba(255, 255, 255, 0.2);
    color: #ffffff;
    font-weight: 600;
  }
`;

const UserArea = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 0.8rem;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.3rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 120rem;
  margin: 0 auto;
  padding: 2.4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 1.6rem;
  }
`;

export function AppLayout() {
  const { user, canWrite, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleLinks = NAV_ITEMS.filter((item) => !item.writeOnly || canWrite);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <Shell>
      <Header>
        <BrandGroup>
          <MenuToggle
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Alternar menu de navegação"
          >
            ☰
          </MenuToggle>
          <BrandTitle>QuimiPort</BrandTitle>
        </BrandGroup>

        <DesktopNav>
          {visibleLinks.map((item) => (
            <StyledNavLink key={item.to} to={item.to} end={item.to === '/cargas'}>
              {item.label}
            </StyledNavLink>
          ))}
        </DesktopNav>

        <UserArea>
          {user && (
            <UserInfo>
              <span>{user.nome}</span>
              <Badge tone="info">{user.perfil}</Badge>
            </UserInfo>
          )}
          <Button variant="secondary" size="sm" onClick={handleLogout}>
            Sair
          </Button>
        </UserArea>
      </Header>

      <MobileNav $open={menuOpen}>
        {visibleLinks.map((item) => (
          <StyledNavLink
            key={item.to}
            to={item.to}
            end={item.to === '/cargas'}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </StyledNavLink>
        ))}
      </MobileNav>

      <Main>
        <Outlet />
      </Main>
    </Shell>
  );
}
