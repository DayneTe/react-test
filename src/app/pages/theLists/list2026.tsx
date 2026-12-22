/* eslint-disable react/no-unescaped-entities */
import React from "react"
import Image from "next/image"

interface listProps {
    onBack: () => void
}
const List2026: React.FC<listProps> = ({ onBack }) => {
    return (
        <div className="bg-gradient-to-b from-[#8b3d3d] via-[#322981] to-[#af5d2e] via-60% to-88% pt-4">
            <button className="py-2 px-7 bg-white text-black font-bold rounded-md mt-5 ml-5 hover:cursor-pointer hover:bg-gray-600 hover:text-white"
                onClick={onBack}>Back</button>

            <div className="max-w-[1300px] mx-auto">
                <div className="postContainer">

                    <h1 className="text-3xl font-bold mt-5">The List 2026</h1>
                    <br />

                    <div className="text-[1.20rem] leading-5.5">
                        <p>
                            I play a lot of games every year. Some I have played before, some
                            are decades old, and some are new. I wanted to keep track of this,
                            so I created <strong>&quot;The List.&quot;</strong>
                        </p>

                        <br />

                        <p>
                            <strong>The List</strong> is the list of every game I have played
                            in a year, even if I played for one hour in total. Every Game.
                        </p>

                        <br />

                        <p>
                            So now I will speak of the games that left an impression on me,
                            good or bad.
                        </p>
                    </div>

                    <div className="listAward">
                        <h1>Best Game I Barely Play</h1>
                        <hr />

                        <h2>Avatar Legends</h2>

                        <Image
                            className="my-4"
                            src="/List2026/ava.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>When this game was first revealed mostly everyone I saw was making fun of it, however, I thought this game looked sick from the moment I saw it and I was vindicated when I got into the first alpha and realized that the game was actually sick. The game looks like the show and every character plays exactly how you would expect them to based on the show. I haven't played it much since released due to being busy with other ‘things” but this is the best fighting game i've played in a very long time.</p>
                    </div>

                    <div className="listAward">
                        <h1>Can't Stop Playing</h1>
                        <hr />

                        <h2>Deadlock</h2>

                        <Image
                            className="my-4"
                            src="/List2026/deadlock.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            Ever since I stopped playing Tekken 8 (rip) I have been using Deadlock to fill that competitive void in my heart. By all accounts I should hate this game. I do not like MOBAs, I do not like matches that go on for more than 10 minutes, and I do not like team games. However, Deadlock is the perfect storm of gameplay depth, movement, character design, and visuals to suck me in like any other fighting game. I got invited to the game at the beginning of the year by a friend and at the end of that same year I doubled their playtime and am still in the 4th lowest rank. Playing this game well is so satisfying that I have to keep coming back as it gives me the exact same itch of playing Tekken.
                        </p>
                    </div>

                    <div className="listAward">
                        <h1>Surprisingly Good</h1>
                        <hr />

                        <h2>Sanabi</h2>

                        <Image
                            className="my-4"
                            src="/List2026/Sanabi.webp"
                            alt=""
                            width={800}
                            height={450}
                            quality={100}
                        />

                        <p>
                            One of my favorite mechanics in any video game are grappling hooks, specifically ones based on momentum. So imagine my excitement when I get recommended a pixel art, katana zero inspired grappling hook focused game. My favorite way to describe this game is “It's like Katana Zero but with a grappling hook and it's a finished game.” Chaining together hooks to get a ton of momentum to just fly through levels is so satisfying. The story was surprisingly really charming and kept me interested from start to finish which worked well with the length of the game. This game feels like it doesn't waste your time at all, it knows exactly what it wants to be and it does it very well and ends. If you enjoyed the base game they even have a free dlc which is also really fun. I really like this game.
                        </p>
                    </div>

                    <div className="listAward">
                        <h1>Most Disappointing</h1>
                        <hr />

                        <h2>Fire Emblem Fortune’s Weave</h2>

                        <Image
                            className="my-4"
                            src="/List2026/FEFW.webp"
                            alt=""
                            width={800}
                            height={450}

                        />

                        <p>
                            Fire Emblem is a series where I have higher expectations for because I know the gameplay will be fun. Unfortunately for this game the gameplay is not good. I had hopes for this game reading reviews because they said the maps had interesting win conditions and gimmicks like Fire Emblem Fates (my favorite one). These guys were lying hard. In Fortune’s Weave they made the amazing decision to have part 1 be 20% fire emblem maps and 80% running around a gameboard map doing clashes and sidequests where you fight 5 wolves with negative difficulty. Don't worry though because part 2 is more like a traditional fire emblem with back to back maps except almost all of these maps are just uninteresting. Don't worry though because part 3 has actual “interesting” objectives where you have to manage your free time well to build up your army’s resources and it has actual fire emblem maps for a decent chunk of it. Unfortunately every map is plagued by the most uninteresting miasma mechanic which 90% boils down to if you stand in the purple you take more damage and Underworld Boon heavily limits your strategies because “enemies just take 50% less damage now”. There is much much more I can complain about but ill end it here. This game is like Final Fantasy 7 Remake where if you delete like 70% of the game it actually becomes pretty good but that isn't the game I got sadly.
                        </p>
                    </div>

                    <div className="listAward">
                        <h1>Honorable Mentions</h1>
                        <hr />

                        <h2>Tsukihime</h2>

                        <Image
                            className="my-4"
                            src="/List2026/tsukihime.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            I only played this because I really like Melty Blood and I wanted to learn more about the characters. I was very surprised to learn that the story here is quite interesting and the art is beautiful. This game was made in 2000 and it very much shows. It is very weird at times but I ended up finishing the 2 main routes so clearly I enjoyed this one.
                        </p>

                        <h2 className="pt-10">Until Then Afterimages</h2>

                        <Image
                            className="my-4"
                            src="/List2026/UTAI.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            My favorite game from 2024 got DLC and who would have guessed it's pretty good. The theme of this story is to explore what it means to carry on living in the presence of absence and yeah it does that pretty well in 2 distinct ways. Like the original I don't want to say much but, this one is very good as well.
                        </p>

                        <h2 className="pt-10">Ace Combat 8</h2>

                        <Image
                            className="my-4"
                            src="/List2026/AC8.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            My 2nd favorite game I played this year. I already loved Ace Combat 7 and Ace Combat 8 just takes 7 and turns the intensity up to 11. Before you would just have some missiles and maybe a map hazard coming at you but now it's a ton of missiles, map hazards, railguns, battleship guns, all while you have to protect a land unit. The story is over the top and cheesy in the perfect way I'd expect from an ace combat game and as usual the soundtrack is top notch.
                        </p>

                        <h2 className="pt-10">Halo 1</h2>

                        <Image
                            className="my-4"
                            src="/List2026/Halo1.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            For some reason I got the urge to play Halo 1 so I grabbed my friend and we played through the entire game and it was a blast. It’s crazy how this game feels like it hasn't aged at all; in fact this game somehow feels more advanced at least enemy AI wise than games i've played in the last 5 years. Halo 1 is like the perfect intense, gameplay focused, shooter I've played since Titanfall 2. I highly recommend playing this game with a friend. It had me laughing on end for hours.
                        </p>
                    </div>

                    <div className="listAward">
                        <h1>Worst Game</h1>
                        <hr />
                        <h2>FF13</h2>

                        <Image
                            className="my-4"
                            src="/List2026/FF13.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            I heard many times before playing this game that it is not good as you can see by its spot. I also agree with those people. This game is very nice to look at, the music is pretty good, and the combat is very fun; unfortunately all of these things cannot carry how boring this game is to play. The actual gameplay of Final Fantasy 13 is walking in a semi-straight line into fights that could be engaging if they took even the smallest amount of brain power to complete and repeat this for hours. I played this game for 10 hours which is a lot more than most games I don't enjoy and I really tried to give it shot but it truly is just too boring for me
                        </p>
                    </div>



                    <div className="listAward relative pt-85">
                        <div className="relative">
                            <h1>Favorite Game</h1>

                            <Image
                                className="absolute left-1/8 top-10 -translate-y-1/2 !w-25 !border-0 rotate-12"
                                src="/List2026/pin.png"
                                alt=""
                                width={150}
                                height={450}
                            />
                        </div>

                        <hr />
                        <h2>Trails in the Sky 2nd Chapter</h2>

                        <Image
                            className="my-4"
                            src="/List2026/trails.webp"
                            alt=""
                            width={800}
                            height={450}
                        />

                        <p>
                            These are meant to be mini-reviews so I'll try to do this one short. Since I played Trails in the Sky 1st Chapter this was my most anticipated game. I even waited for the exact moment for the demo to release so I could play the prologue as soon as humanly possible. The 1st chapter was my second favorite game I played last year but that's only because void stranger is very easily one of the best games ever made. So we arrive at the continuation and oh my lord I adore this video game so much. I believe this is the closest game to perfection I have ever played in my life.
                        </p>

                        <p>
                            The soundtrack is phenomenal; it's no Bravely Default but it very much is in my top 15 at the very least. The visuals are amazing and I'm not even particularly a fan of the “anime” aesthetic but this game is beautiful. The environments, character models, enemy designs, and especially the animations are top notch. I was already very interested in the narrative from start to finish. The character work rises even higher with the wonderful voice acting and endearing dialogue.
                        </p>

                        <p>
                            Finally the most important part, the gameplay is the best i've ever played in a turn based rpg. My first playthrough was on Nightmare which is the hardest difficulty and I don't think I've ever had that much fun playing an rpg ever. There are so many things you have to keep track of like the usual hp and mp, while also having many debuffs and buffs, while also having to keep track of your positioning as well and the difficulty compliments this so well. There was not a single mechanic in my playthrough I did not have to use to complete this game and that's how it should be for every rpg especially on the hardest difficulty. This all culminates into one of the most fun and rewarding games I have ever played.
                        </p>

                        <p>
                            This game made me happy, sad, surprised, hyped, angry (good), and cry like a baby. Trails in the Sky 2nd Chapter does literally everything so extremely well that it has become my favorite game of all time.
                        </p>

                    </div>

                    <Image
                        className="mx-auto mt-5 mb-1"
                        src="/List2026/est.png"
                        alt=""
                        width={120}
                        height={450}
                    />
                    <p className="text-center pb-10">+I got headache from playing this game so much but I didn't want to stop so I tanked it for another 4 days straight</p>
                </div>


                <button className="py-2 px-7 bg-white text-black font-bold rounded-md mb-5 ml-5 hover:cursor-pointer hover:bg-gray-600 hover:text-white"
                    onClick={onBack}>Back</button>
            </div>
        </div>
    )
}
export default List2026;