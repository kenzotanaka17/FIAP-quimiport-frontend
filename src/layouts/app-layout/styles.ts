import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.header`
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  padding: 1.4rem 2.4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

export const BrandTitle = styled.span`
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.04rem;
`;

export const MenuToggle = styled.button`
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

export const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.8rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

export const MobileNav = styled.nav<{ $open: boolean }>`
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    flex-direction: column;
    gap: 0.8rem;
    padding: 1.2rem 2.4rem;
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }
`;

export const StyledNavLink = styled(NavLink)`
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

export const UserArea = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 0.8rem;
  }
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.3rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 120rem;
  margin: 0 auto;
  padding: 2.4rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 1.6rem;
  }
`;
