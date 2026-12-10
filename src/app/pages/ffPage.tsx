import React, { useState } from "react";
import Bojza from "./xivPages/bozja";
import Cosmic from "./xivPages/cosmic";
import ForkedT from "./xivPages/forkedT";

const entries = [
    Bojza,
    Cosmic,
    ForkedT,
]

const FfPage: React.FC = () => {

    const [page, setPage] = useState(0);

    const totalPages = entries.length;

    const currentSpread = entries[page];

    const changePage = (direction: number) => {
        setPage(prev =>
            Math.max(0, Math.min(totalPages - 1, prev + direction))
        );
    };

    return (

            <div className="bg-[#47332C] w-full h-full mx-auto flex justify-center">

                <div className="bg-neutral-800 w-[850px] h-[88%] mt-15 mx-auto">

                    <div className="bg-neutral-800 w-full h-full mt-5 relative mx-auto">

                        <div className="w-[97%] h-full mx-auto">
                            {currentSpread}
                        </div>

                        <div className="relative bottom-12 flex justify-center items-center gap-10">

                            <button
                                onClick={() => changePage(-1)}
                                disabled={page === 0}
                                className="text-4xl cursor-pointer disabled:opacity-30"
                            >
                                ←
                            </button>

                            <p className="mt-2 text-white">
                                {page + 1} / {totalPages}
                            </p>

                            <button
                                onClick={() => changePage(1)}
                                disabled={page === totalPages - 1}
                                className="text-4xl cursor-pointer disabled:opacity-30"
                            >
                                →
                            </button>

                        </div>

                    </div>
                </div>
            </div>
    );
};
export default FfPage;