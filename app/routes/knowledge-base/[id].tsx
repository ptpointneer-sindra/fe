import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";
import {
    User,
    Calendar,
    Folder,
    ChevronRight,
    ThumbsUp,
    ThumbsDown,
} from "lucide-react";
import PageHeaderSection from "~/components/layout/PageHeaderSection";
import { useGetKnowledgeDetail } from "~/hooks/api/knowledge/useGetKnowledgeDetail";
import { useParams } from "react-router";
import moment from "moment";

// Data dummy untuk 'Related Article'
const relatedArticles = [
    { title: "What Secure Password?", description: "Deskripsi" },
    { title: "How Create New Ticket?", description: "Deskripsi" },
    { title: "Security Guidelines", description: "Deskripsi" },
    { title: "System Configuration", description: "Deskripsi" },
];

export default function ArticleDetailPage() {
    const { id } = useParams()
    const knowledge = useGetKnowledgeDetail(id!)

    const data = knowledge?.data?.data
    return (
        <>
            <PageHeaderSection parents={[{href: '/knowledge-base', label: 'Knowledge Base'}]} title="Detail" subtitle="Displays your submitted tickets that are still being processed" />
            <section className="w-full py-24 text-accent font-[Instrument_Sans]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
                        {/* Kolom Kiri: Konten Artikel */}
                        <main className="lg:col-span-2">
                            {/* Gambar Utama */}
                            <div className="w-full aspect-video relative overflow-hidden rounded-xl mb-6">
                                <img
                                    src={data?.image_url}
                                    alt="Article hero image"
                                    className="bg-gray-200 object-cover"
                                />
                            </div>

                            {/* Meta Info Artikel */}
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-500 mb-6">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    <span>Author: {data?.author?.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>Published: {moment(data?.created_at).format("DD MMM YYYY")}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Folder className="w-4 h-4" />
                                    <span>Category: {data?.category?.name}</span>
                                </div>
                            </div>

                            {/* Isi Artikel */}
                            <article
                                className="prose max-w-none prose-gray tiptap"
                                dangerouslySetInnerHTML={{ __html: data?.content }}>
                            </article>
                        </main>

                        {/* Kolom Kanan: Sidebar */}
                        <aside className="lg:col-span-1 mt-8 lg:mt-0 flex flex-col gap-6">
                            {/* Kartu Artikel Terkait */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Related Article</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-2">
                                    {relatedArticles.map((article, index) => (
                                        <a
                                            key={index}
                                            href="#"
                                            className="flex justify-between items-center p-3 -mx-3 rounded-lg hover:bg-gray-100 transition-colors"
                                        >
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    {article.title}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {article.description}
                                                </p>
                                            </div>
                                            <ChevronRight className="w-5 h-5 text-gray-400" />
                                        </a>
                                    ))}
                                </CardContent>
                            </Card>

                            {/* Kartu Feedback Artikel */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Article Feedback</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="font-medium text-gray-800">
                                        Was this article helpful?
                                    </p>
                                    <div className="flex flex-row flex-wrap gap-2">
                                        <Button variant="outline" className="w-full hover:border-green-500 hover:bg-green-50 hover:text-green-600">
                                            <ThumbsUp className="w-4 h-4 mr-2" /> Yes
                                        </Button>
                                        <Button variant="outline" className="w-full hover:border-red-500 hover:bg-red-50 hover:text-red-600">
                                            <ThumbsDown className="w-4 h-4 mr-2" /> No
                                        </Button>
                                    </div>
                                    <Textarea placeholder="Leave Feedback or Suggestion..." />
                                    <Button className="w-full">Submit</Button>
                                </CardContent>
                            </Card>
                        </aside>
                    </div>
                </div>
            </section >
        </>
    );
}