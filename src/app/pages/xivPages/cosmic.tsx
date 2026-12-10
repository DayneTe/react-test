import BookSpread from "@/app/components/BookSpread";
import Image from "next/image";

const Testie2 = [
    <BookSpread
        key={"testie2"}
        left={
            <div>
                <h1 className="text-3xl text-center tracking-wide">Cosmic Exploration</h1>
                <hr className="py-2" />
                <p>Before Dawntrail I never cared for crafting and gathering. I thought both were pretty uninteresting. Since I pay 13 bucks a month to play I try to do every new piece of content they add. So I went on to the moon for some Cosmic Exploration and I end up finding an actual fun piece of gathering content. In my many thousands of hours playing this game this is the only time I have ever used my brain while gathering and it felt good. I enjoyed it so much that I completed my first ever gatherer/crafter relic.</p>
                <p>I wish there was more of a reason to explore the planet rather than it being just a pretty backdrop and I wish some of the harder missions weren&#39;t as rng dependent but other than that I was pleasantly surprised and highly enjoyed myself.</p>
            </div>
        }
        right={
            <div>
                <Image src={'/xiv/Cosmic/planet1.webp'}
                className="rotate-5"
                    width={210}
                    height={280}
                    quality={90} alt={""} />

                <Image src={'/xiv/Cosmic/planet2.webp'}
                className="-rotate-10 translate-x-35 translate-y-4"
                    width={210}
                    height={280}
                    quality={90} alt={""} />

                <Image src={'/xiv/Cosmic/planet3.webp'}
                className="rotate-3 translate-y-10"
                    width={210}
                    height={280}
                    quality={90} alt={""} />

                <Image src={'/xiv/Cosmic/planet4.webp'}
                className="-rotate-5 translate-x-35 translate-y-15"
                    width={210}
                    height={280}
                    quality={90} alt={""} />

            </div>
        }

    />
]
export default Testie2