interface BookSpreadProps {
    left: React.ReactNode;
    right: React.ReactNode;
}

export default function BookSpread({ left, right }: BookSpreadProps) {
    return (
        <div className="flex w-full h-full justify-center">
            <div className="bg-[#e4c789] mask-[url('/page.png')] mask-size-[24em] mask-top-left w-1/2 h-[92%] p-7 text-black overflow-hidden font-nothingYou text-xl">
                {left}
            </div>

            <div className="bg-[#e4c789] mask-[url('/page.png')] mask-size-[24em]  mask-top-right w-1/2 h-[92%] p-7 border-l-2 border-black/10 text-black overflow-hidden font-nothingYou text-xl">
                {right}
            </div>
        </div>
    );
}