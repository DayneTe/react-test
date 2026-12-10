import BookSpread from "@/app/components/BookSpread";
import Image from "next/image";

const ForkedT = [
    <BookSpread key={"Forked"}
        left={
            <div>
                <h1 className="text-3xl text-center tracking-wide">Forked Tower</h1>
                <hr className="py-2" />
                <p>
                    I never did Delubrum Savage so Forked Tower Blood was my first 48 man raid in quite awhile. While the gameplay mechanics of Occult were less interesting than Bozja and Eureka I still enjoyed myself a lot doing this raid. I started my progression a couple months after it came out because I was bored one day and saw someone recruiting in party finder. Due to me having little to no gear I was raising and healing duty which is usually more fun anyways. I did all my progression with the same group and I enjoyed every session. The highlights were definitely the parallel bridges and the Dead Stars. I really really like the parts of these raids where one big mistake kills everyone which keeps the fight intense and yet it doesn&apos;t feel super punishing.
                    Overall it was a really fun time with good vibes, good music, good fights and decent rewards.
                </p>

            </div>
        }

        right={
            <div className="">
                <Image src={'/xiv/ForkedT/fork1.webp'}
                    className="rotate-5 mx-auto mb-8"
                    width={300}
                    height={280}
                    quality={90} alt={""} />
                <Image src={'/xiv/ForkedT/fork2.webp'}
                    className="-rotate-5 mx-auto mb-10"
                    width={300}
                    height={280}
                    quality={90} alt={""} />
                <Image src={'/xiv/ForkedT/fork3.webp'}
                    className="mx-auto"
                    width={300}
                    height={280}
                    quality={90} alt={""} />
            </div>
        } />
]

export default ForkedT;