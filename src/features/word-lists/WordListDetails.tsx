import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { axiosClient } from "../api/axios";

interface IWord {
    id: number;
    value: string;
}

interface IWordListItem {
    word_id: number;
    word: IWord;
}

export default function WordListDetails() {
    const { listId } = useParams();
    const navigate = useNavigate();

    const [words, setWords] = useState<IWordListItem[]>([]);

    useEffect(() => {
        axiosClient.get(`/word-lists/${listId}`)
            .then((res) => {
                setWords(res.data.wordListItems);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [listId]);

    return (
        <div className="min-h-screen bg-[#F5F5ED] p-8">
            <div className="max-w-5xl mx-auto">
                <div className="mb-8">
                    <p className="text-sm font-medium text-[#1F6F5C] mb-2">
                        MY VOCABULARY
                    </p>

                    <h1 className="text-3xl font-bold text-[#1B1F23]">
                        Words
                    </h1>

                    <p className="text-[#777C80] mt-2">
                        All words in this list
                    </p>
                </div>

                <div className="mb-5">
                    <p className="text-sm text-[#777C80]">
                        Total words
                    </p>
                    <p className="text-2xl font-semibold text-[#1B1F23]">
                        {words.length}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {words.map((item) => (
                        <div
                            key={item.word_id}
                            onClick={() => navigate(`/words/${item.word_id}`)}
                            className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-200 cursor-pointer"
                        >
                            <h2 className="text-xl font-semibold text-[#1F6F5C]">
                                {item.word.value}
                            </h2>
                        </div>
                    ))}
                </div>

                {words.length === 0 && (
                    <p className="text-[#4A4F55]">
                        No words in this list yet.
                    </p>
                )}
            </div>
        </div>
    );
}