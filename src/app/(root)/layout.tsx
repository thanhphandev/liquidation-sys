import { getAllParentCategories } from '@/actions/categories.action'
import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'
import FloatingActions from '@/components/layout/root/liquidation-button'

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const result = await getAllParentCategories();
  return (
    <div>
      <FloatingActions />
      <Header categories={result || []} />
      {children}
      <Footer />
    </div>
  )
}

export default Layout
