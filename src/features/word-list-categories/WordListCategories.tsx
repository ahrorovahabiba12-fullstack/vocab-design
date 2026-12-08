import { useEffect, useState } from "react";
import { axiosClient } from "../api/axios";
import { useNavigate } from "react-router";

interface IWordListCategory {
    id: number;
    title: string;
    description: string | null;
    list_count: number;
    word_count: number;
    position: number;
}

export default function WordListCategories() {
    const [categories, setCategories] = useState<IWordListCategory[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        axiosClient.get("/word-list-categories")
            .then((res) => {
                setCategories(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <div className="min-h-screen bg-[#F5F5ED] p-8">

            <h1 className="text-3xl font-semibold text-[#1B1F23] mb-2">
                My Word List Categories
            </h1>

            <p className="text-[#777C80] mb-8">
                Organize your vocabulary into categories
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {categories.map((category) => (
                    <div
                        key={category.id}
                        onClick={() => navigate(
                            `/word-list-categories/${category.id}/word-lists`
                        )}
                        className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-1 transition"
                    >
                        <h2 className="text-xl font-semibold text-[#1F6F5C]">
                            {category.title}
                        </h2>

                        <p className="text-[#4A4F55] mt-2 mb-6">
                            {category.description || "No description"}
                        </p>

                        <div className="grid grid-cols-2 gap-3">

                            <div className="bg-[#F5F5ED] rounded-xl p-4">
                                <p className="text-sm text-[#777C80]">
                                    Lists
                                </p>

                                <p className="text-2xl font-semibold text-[#1F6F5C] mt-1">
                                    {category.list_count}
                                </p>
                            </div>

                            <div className="bg-[#F5F5ED] rounded-xl p-4">
                                <p className="text-sm text-[#777C80]">
                                    Words
                                </p>

                                <p className="text-2xl font-semibold text-[#1F6F5C] mt-1">
                                    {category.word_count}
                                </p>
                            </div>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}