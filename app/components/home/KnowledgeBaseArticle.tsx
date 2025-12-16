import { Link } from "react-router";
import { useGetKnowledge } from "~/hooks/api/knowledge/useGetKnowledge";
import { Badge } from "../ui/badge";

const KnowledgeBaseArticle = () => {
    const knowledgeBase = useGetKnowledge();

    const rawArticles = knowledgeBase?.data?.data ?? [];

    let articles = rawArticles.slice(0, 3);

    while (articles.length < 3 && articles.length > 0) {
        articles.push(articles[articles.length - 1]);
    }

    return (
        <section className="flex justify-center items-center">
            <div className="flex flex-col py-12 lg:py-16 justify-center max-w-6xl w-full items-center px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 sm:flex-row justify-between items-center sm:items-end w-full mb-4">
                    <h1 className="text-[#111827] font-semibold font-[Instrument_Sans] text-3xl sm:text-4xl text-center sm:text-left">Knowledge Base Articles</h1>
                    <Link to="/knowledge-base" className="font-[Inter] font-medium text-[#2563EB] text-center sm:text-right">View All Articles → </Link>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 font-[Instrument_Sans]">
                    {articles.map(article => (
                        <Link className="flex flex-col rounded-xl shadow-md cursor-pointer" to={`/knowledge-base/${article.id}`}>
                            <img className="aspect-[429/192] rounded-t-xl object-cover" src={article.image_url} alt="" />
                            <div className="flex flex-col p-6">
                                <div className="flex flex-row items-center">
                                    <Badge variant={"default"}>{article.category.name}</Badge>
                                    <span className="ml-2 text-sm font-[Inter] text-[#6B7280]">5 min read</span>
                                </div>
                                <h1 className="mt-2 mb-4 font-semibold text-lg font-[#111827]">{article.title}</h1>
                                <p className="text-sm font-[Inter] text-[#6B7280]">{article.brief}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default KnowledgeBaseArticle