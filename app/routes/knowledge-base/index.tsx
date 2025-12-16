import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "~/components/ui/carousel";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import {
  Search,
  SlidersHorizontal,
  Server,
  AlertTriangle,
  FileText,
  Settings,
  ChevronRight,
} from "lucide-react";
import PageHeaderSection from "~/components/layout/PageHeaderSection";
import { useGetKnowledge } from "~/hooks/api/knowledge/useGetKnowledge";
import type { KnowledgeBase } from "~/types/api/knowledge";
import { Link, useSearchParams } from "react-router";
import { useGetCategory } from "~/hooks/api/category/useGetCategory";
import { useEffect, useState } from "react";

// Komponen Card Artikel (Helper)
// Anda bisa membuat ini sebagai komponen terpisah jika mau
function ArticleCard({ knowledge }: { knowledge: KnowledgeBase }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="h-40 bg-slate-800 flex items-center justify-center text-white flex-col">
          <img src={knowledge?.image_url} className="w-full h-full" alt="" />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg leading-tight">
            {knowledge.title}
          </h3>
          {/* @ts-ignore */}
          <p className="text-sm text-gray-600 mt-1">{knowledge.author.name}</p>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-gray-500">
        {/* <span>aa</span> */}
        <span className="flex-1">5 min read</span>
        <Button variant="secondary" asChild>
          <Link to={`/knowledge-base/${knowledge.id}`}>Read More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

// Komponen Utama Halaman
export default function KnowledgeBasePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category_id");
  const searchParam = searchParams.get("search");

  const [search, setSearch] = useState(searchParam || "");
  const [categoryId, setCategoryId] = useState<number | null>(
    categoryParam ? parseInt(categoryParam) : null
  );
  const knowledgeBase = useGetKnowledge();
  const { data: categories } = useGetCategory();
  const relatedarticle = useGetKnowledge({
    search,
    category_id: categoryId,
  });
  const { data } = useGetCategory();
  console.log(data);
  useEffect(() => {
    setSearch(searchParam || "");
    setCategoryId(categoryParam ? parseInt(categoryParam) : null);
  }, [searchParam, categoryParam]);

  const handleSearch = () => {
    // update URL query params
    const params: any = {};
    if (search) params.search = search;
    if (categoryId) params.category_id = categoryId;
    setSearchParams(params);
  };

  const handleSelectCategory = (id: number) => {
    setCategoryId(id);
    setSearchParams({ search, category_id: id });
  };

  return (
    <>
      <PageHeaderSection
        title="Knowledge Base"
        subtitle="Displays your submitted tickets that are still being processed"
      />
      <section className="w-full py-24 text-accent font-[Instrument_Sans]">
        <div className="max-w-6xl mx-auto p-4 sm:p-6 bg-gray-50/50 min-h-screen">
          {/* 1. Header Pencarian */}
          <header className="flex w-full items-center gap-2 mb-6">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search Article"
                className="pl-10 text-base"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button
            onClick={handleSearch}
              size="lg"
              className="hidden sm:inline-flex"
            >
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
            <Button
            onClick={handleSearch}
              size="icon"
              variant="outline"
              className="sm:hidden"
            >
              <Search className="h-5 w-5" />
            </Button>
            {/* <Button size="icon" variant="outline">
              <SlidersHorizontal className="h-5 w-5" />
            </Button> */}
          </header>

          {/* 2. Grid Utama */}
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 2a. Kolom Kiri */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              {/* Kartu Kategori */}
              <Card>
                <CardHeader>
                  <CardTitle>Browse Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {data?.data?.map((item: any) => (
                    <a
                      key={item.id}
                      href={`/knowledge-base?category_id=${item.id}`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            <Server className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{item.name}</p>{" "}
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </a>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* 2b. Kolom Kanan */}
            <div className="lg:col-span-2 space-y-8">
              {/* Bagian: Related Articles */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">
                  Related Articles
                </h2>
                <Carousel opts={{ align: "start" }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {relatedarticle?.data?.data.map((knowledge) => (
                      <CarouselItem className="pl-4 md:basis-1/2">
                        <ArticleCard knowledge={knowledge} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden lg:inline-flex" />
                  <CarouselNext className="hidden lg:inline-flex" />
                </Carousel>
              </section>

              {/* Bagian: Top Article */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Top Article</h2>
                <Carousel opts={{ align: "start" }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {knowledgeBase?.data?.data.map((knowledge) => (
                      <CarouselItem className="pl-4 md:basis-1/2">
                        <ArticleCard knowledge={knowledge} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden lg:inline-flex" />
                  <CarouselNext className="hidden lg:inline-flex" />
                </Carousel>
              </section>

              {/* Bagian: Article Feedback */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">
                  Article Feedback
                </h2>
                <Carousel opts={{ align: "start" }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {knowledgeBase?.data?.data.map((knowledge) => (
                      <CarouselItem className="pl-4 md:basis-1/2">
                        <ArticleCard knowledge={knowledge} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden lg:inline-flex" />
                  <CarouselNext className="hidden lg:inline-flex" />
                </Carousel>
              </section>
            </div>
          </main>
        </div>
      </section>
    </>
  );
}
