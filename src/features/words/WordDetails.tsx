
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { axiosClient } from "../api/axios";

interface IMeaning {
    id: number;
    short_value: string;
    value: string;
    normalized_value: string;
}

interface IPronunciationCategory {
    id: number;
    title: string;
    description: string;
}

interface IPronunciation {
    id: number;
    value: string;
    audio: string;
    category: IPronunciationCategory;
}

interface IPartOfSpeech {
    id: number;
    title: string;
    short_title: string;
    description: string;
}

interface IDictionary {
    id: number;
    title: string;
    description: string;
    source_language_id: number;
    target_language_id: number;
    is_active: boolean;
    word_count: number;
}

interface ITranslation {
    id: number;
    dictionary_id: number;
    meaning_id: number;
    word_id: number;
    value: string;
    normalized_value: string;
    notes: string;
    position: number;
}

interface IWord {
    id: number;
    value: string;
    normalized_value: string;
    dictionary_id: number;
    part_of_speech_id: number;
    part_of_speech: IPartOfSpeech;
    meanings: IMeaning[];
    pronunciations: IPronunciation[];
    dictionary: IDictionary;
    translations: ITranslation[];
}

export default function WordDetails() {
    const { id } = useParams();

    const [word, setWord] = useState<IWord | null>(null);

    useEffect(() => {
        axiosClient.get(`/words/${id}`)
            .then((res) => {
                setWord(res.data.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id]);

    return (
        <div className="min-h-screen bg-[#F5F5ED] p-8">
            {word && (
                <div className="max-w-5xl mx-auto">

                    {/* Word Header */}
                    <div className="bg-white border border-[#E3DFD3] rounded-2xl p-8 shadow-sm mb-6">
                        <p className="text-sm font-medium text-[#1F6F5C] mb-2">
                            MY VOCABULARY
                        </p>

                        <h1 className="text-4xl font-bold text-[#1B1F23]">
                            {word.value}
                        </h1>

                        <h2 className="text-lg font-semibold text-[#1F6F5C] mt-4">
                            {word.dictionary.title}
                        </h2>

                        <p className="text-[#777C80] mt-1">
                            {word.dictionary.description}
                        </p>
                    </div>

                    {/* Part of Speech */}
                    <div className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm mb-6">
                        <h2 className="text-xl font-bold text-[#1B1F23] mb-4">
                            Part of Speech
                        </h2>

                        <p className="text-lg font-semibold text-[#1F6F5C]">
                            {word.part_of_speech.title}
                        </p>

                        <p className="text-sm text-[#777C80] mt-1">
                            {word.part_of_speech.short_title}
                        </p>

                        <p className="text-[#4A4F55] mt-3">
                            {word.part_of_speech.description}
                        </p>
                    </div>

                    {/* Pronunciations */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-[#1B1F23] mb-5">
                            Pronunciations
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {word.pronunciations.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm"
                                >
                                    <p className="text-2xl font-semibold text-[#1F6F5C]">
                                        {item.value}
                                    </p>

                                    <h3 className="font-semibold text-[#1B1F23] mt-4">
                                        {item.category.title}
                                    </h3>

                                    <p className="text-sm text-[#777C80] mt-1">
                                        {item.category.description}
                                    </p>

                                    <audio controls className="w-full mt-5">
                                        <source
                                            src={`http://localhost:3001/${item.audio.startsWith("uploads/") ? item.audio : `uploads/audio/${item.audio}`}`}
                                            type="audio/ogg"
                                        />
                                    </audio>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Meanings */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-[#1B1F23] mb-5">
                            Meanings
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {word.meanings.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm"
                                >
                                    <h3 className="text-lg font-semibold text-[#1F6F5C]">
                                        {item.short_value}
                                    </h3>

                                    <p className="text-[#4A4F55] mt-3">
                                        {item.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Translations */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-[#1B1F23] mb-5">
                            Translations
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {word.translations.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white border border-[#E3DFD3] rounded-2xl p-6 shadow-sm"
                                >
                                    <h3 className="text-xl font-semibold text-[#1F6F5C]">
                                        {item.value}
                                    </h3>

                                    <p className="text-[#777C80] mt-2">
                                        {item.notes}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {word.translations.length === 0 && (
                            <p className="text-[#4A4F55]">
                                No translations available yet.
                            </p>
                        )}
                    </div>

                </div>
            )}
        </div>
    );
}
