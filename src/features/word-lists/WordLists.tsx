import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { axiosClient } from "../api/axios";
import { useNavigate } from "react-router";

interface IWordList {
    id: number;
    title: string;
    description: string | null;
    word_count: number;
    position: number;
    category_id: number;
}

export default function WordLists() {
    const { categoryId } = useParams();
    const navigate = useNavigate();

    const [wordLists, setWordLists] = useState<IWordList[]>([]);

    useEffect(() => {
        axiosClient.get("/word-lists")
            .then((res) => {
                const filteredLists = res.data.filter(
                    (list: IWordList) => list.category_id === Number(categoryId)
                );;

                setWordLists(filteredLists);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [categoryId]);

    return (
        <div className="min-h-screen bg-[#F5F5ED] p-8">
            <h1 className="text-3xl font-semibold text-[#1B1F23] mb-6">
                My Word Lists
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {wordLists.map((list) => (
                    <div
                        key={list.id}
                        onClick={() => navigate(`/word-lists/${list.id}`)}
                        className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition"
                    >
                        <h2 className="text-xl font-semibold text-[#1F6F5C]">
                            {list.title}
                        </h2>

                        <p className="text-[#4A4F55] mt-2">
                            {list.description || "No description"}
                        </p>

                        <p className="text-[#4A4F55] mt-4 text-sm">
                            Words: {list.word_count}
                        </p>
                    </div>
                ))}
            </div>

            {wordLists.length === 0 && (
                <p className="text-[#4A4F55]">
                    No word lists available yet.
                </p>
            )}
        </div>
    );
}