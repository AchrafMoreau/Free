import { Hero } from '@/components/client/hero'
import { SearchBar } from '@/components/client/search-bar'
import { Categories } from '@/components/client/categories'
import { Trending } from '@/components/client/trending'
import { ClientNavbar } from '@/components/client/navbar'

export default function HomePage() {
  // const router = useRouter();

  /*
  useEffect(() => {
    router.replace("/client");
  }, [router]);
  */

  // Show a loading state while redirecting
  return (
    <div className="relative w-full">
      <ClientNavbar />
      <Hero />
      <SearchBar />
      <Categories />
      <Trending />
    </div>
  );
}
