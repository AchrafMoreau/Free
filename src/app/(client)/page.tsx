import { Hero } from '@/components/client/hero'
import { SearchBar } from '@/components/client/search-bar'
import { Categories } from '@/components/client/categories'
import { Trending } from '@/components/client/trending'

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      <SearchBar />
      <Categories />
      <Trending />
    </div>
  )
}
