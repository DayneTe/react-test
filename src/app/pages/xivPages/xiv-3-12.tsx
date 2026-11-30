import React, { useState } from "react";

const Xiv312: React.FC = () => {
    const [page, setPage] = useState(0);

    const content = [
        "03/12/2026",
        "dwa",
        "way",
    ]

    const PER_PAGE = 2;
    const totalPages = Math.ceil(content.length / PER_PAGE);

    const visibleContent = content.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

    const leftPage = visibleContent.slice(0, 1);
    const rightPage = visibleContent.slice(1, 2);

    return (
        <div className="bg-neutral-800 w-full h-full mt-5 relative">

            <div className="flex w-full h-full justify-center">
                <div className="bg-[#e4c789] w-[95%] max-w-[475px] h-[92%]">
                    <div className="w-full h-full pl-7 pt-4 space-y-2 leading-relaxed">
                        {leftPage.map((item, index) => (
                            <div key={index}>{item}</div>
                        ))}
                    </div>
                </div>

                <div className="bg-[#e4c789] w-[95%] max-w-[475px] h-[92%] border-l-2 border-black/15 shadow-2xl">
                    <div className="w-full h-full pl-7 pt-4 space-y-2 leading-relaxed">
                        {rightPage.map((item, index) => (
                            <div key={index}>{item}</div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative bottom-12 flex justify-center items-center gap-10">
                <button onClick={() => setPage(page - 1)} disabled={page === 0} className="text-4xl cursor-pointer">←</button>
                <p className="mt-2">{page + 1} / {totalPages}</p>
                <button onClick={() => setPage(page + 1)} disabled={page === totalPages - 1} className="text-4xl cursor-pointer">→</button>
            </div>
        </div>
    )
}

export default Xiv312;
