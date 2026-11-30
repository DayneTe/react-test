import BookSpread from "@/app/components/BookSpread";
import Image from "next/image";

const Testie = [
    <BookSpread
        key={"Testie"}
        left={
            <div>
                <h1 className="text-3xl text-center pb-3 tracking-wide">Bozja</h1>
                <p className="font-nothingYou text-xl">I was always a big fan of the Bozja. Coming from Eureka, what Bozja lacked in atmosphere it made up for with its gameplay. The actions and essences work together perfectly which adds so much replayability with how many options you can play around with on a single role or job. After about 5 years of having access to Bozja I finally have acquired all the field records rewarding me with the Al-iklil, a 2 seater mount I will probably never use.</p>
                <p>However, it will remind me of the good times I had there and the bad times I had in Delubrum.</p>
            </div>
        }
        right={
            <div className="w-full h-full">

                <div className="relative w-fit top-30">
                    <Image src={'/xiv/Bozja/bMount.webp'}
                        className="w-[350px] h-[280px] max-w-none shrink-0 rotate-5"
                        width={350}
                        height={280}
                        quality={90} alt={""} />
                </div>
                <div className="bg-white w-10 h-5 absolute opacity-60 top-31 -rotate-35" />
                <div className="bg-white w-10 h-5 absolute opacity-60 top-40 left-198 rotate-35" />
            </div>
        }>
    </BookSpread>
]
export default Testie;