import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Badge, Button } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { NAV_ITEMS } from './constants';
import {
  BrandGroup,
  BrandTitle,
  DesktopNav,
  Header,
  Main,
  MenuToggle,
  MobileNav,
  Shell,
  StyledNavLink,
  UserArea,
  UserInfo,
} from './styles';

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
