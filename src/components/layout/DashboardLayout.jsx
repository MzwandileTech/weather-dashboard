import Header from './Header';
import MobileNav from './MobileNav';

export default function DashboardLayout({ children, headerProps }) {
  return (
    <div className="app-shell">
      <Header {...headerProps} />
      <MobileNav {...headerProps} />
      <main className="app-main">{children}</main>
    </div>
  );
}
