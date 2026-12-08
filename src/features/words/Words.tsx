
import { useEffect, useState } from "react";
import { axiosClient } from "../api/axios";
import { useNavigate } from "react-router";

interface IWord {
    id: number;
    value: string;
}

export default function Words() {
    const [words, setWords] = useState<IWord[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        axiosClient.get("/words")
            .then((res) => {
                console.log(res.data);
                setWords(res.data.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <div className="min-h-screen bg-[#F5F5ED] p-8">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <p className="text-sm font-medium text-[#1F6F5C] mb-2">
                        MY VOCABULARY
                    </p>

                    <h1 className="text-3xl font-bold text-[#1B1F23]">
                        Words
                    </h1>

                    <p className="text-[#777C80] mt-2">
                        Explore all words in your dictionary
                    </p>
                </div>

                {/* Word Count */}
                <div className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm mb-6">
                    <p className="text-sm text-[#777C80]">
                        Total words
                    </p>

                    <p className="text-3xl font-bold text-[#1F6F5C] mt-1">
                        {words.length}
                    </p>
                </div>

                {/* Words */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {words.map((word) => (
                        <div
                            key={word.id}
                            onClick={() => navigate(`/words/${word.id}`)}
                            className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-1 transition duration-200"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-semibold text-[#1F6F5C]">
                                    {word.value}
                                </h2>

                                <span className="text-[#1F6F5C] text-lg">
                                    →
                                </span>
                            </div>

                            <p className="text-sm text-[#777C80] mt-3">
                                View word details
                            </p>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {words.length === 0 && (
                    <div className="bg-white border border-[#E3DFD3] rounded-2xl p-8 text-center">
                        <p className="text-[#4A4F55]">
                            No words available yet.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
}
