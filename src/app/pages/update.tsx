const Update: React.FC = () => {

    return (
        <div className="w-full h-full overflow-y-scroll bg-neutral-300 text-black">
            <div className="w-[80%] max-w-[720px] mx-auto min-h-full bg-neutral-50 px-5">
                <h1 className="text-center text-4xl font-bold pt-6 pb-10">Latest Update</h1>
                <h1 className="text-3xl text-center font-bold pb-3">12/22/26</h1>
                <article className="text-xl space-y-2">
                    <p>
                        The year has nearly come to a close therefore the tradition returns yet again. <span className="font-bold">The List 2026 is finished.</span> I talk about some of my favorite and least favorite things I played this year.
                    </p>
                    <p>
                        I already have a full review written for the game shelf but I wanted to try to do something a bit more interesting visually with this one so be on the look out for that eventually.
                    </p>
                    <p>
                        Lastly, short new post on Its Me going over my year and some goals for next year.
                    </p>
                    <p className="text-center font-bold mt-5">
                        Merry Christmas and Happy New Years! <span style={{ writingMode: 'vertical-rl' }}>:)</span>
                    </p>
                </article>
            </div>
        </div>
    )
}
export default Update