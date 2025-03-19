import { getAllParentCategories } from '@/actions/categories.action'
import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const result = await getAllParentCategories();
  return (
    <div>
      <Header categories={result || []} />
      {children}
      <Footer />
    </div>
  )
}

export default Layout
