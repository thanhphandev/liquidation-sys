import { getAllParentCategories } from '@/actions/categories.action'
import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'
import FloatingActions from '@/components/layout/root/liquidation-button'
import GoogleAnalytics from '@/components/lib/google-analytics'
// import TawkMessenger from '@/components/widgets/tawk-messenger'

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const result = await getAllParentCategories();
  return (
    <div className="flex min-h-screen flex-col bg-slate-50/70">
      <Header categories={result || []} />
      <main className="flex-1">
        {children}
      </main>
      <FloatingActions />
      <GoogleAnalytics />
      {/* <TawkMessenger /> */}
      <Footer />
    </div>
  )
}

export default Layout
