interface NavItem {
  to: string;
  label: string;
  writeOnly?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/cargas', label: 'Cargas' },
  { to: '/cargas/nova', label: 'Nova Carga', writeOnly: true },
  { to: '/produtos', label: 'Produtos Químicos' },
  { to: '/admin/cargas', label: 'Administração', writeOnly: true },
];
