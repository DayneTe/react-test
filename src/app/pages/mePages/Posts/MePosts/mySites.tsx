import Post from "@/app/components/post"
import Image from "next/image";

const MySites: React.FC = () => {
    return (
        <Post title={"My Sites"}>
            <div className="mx-20 text-xl space-y-4 pb-10">

                <p>
                    In my free time I built some websites. Pretty much all of them were just small projects but this is my site about me so I might as well talk about them here. The first of which being a notes app which would save across visits. This was mainly just a test into learning about node.js which led into learning a decent amount about text editors and making things draggable. Funnily enough the node stuff was the easiest part about this whole project and most time was spent on moving and resizing the text editors. Lastly, due to using the free plan it can get shut off after a while of inactivity but you get what you pay for. (there also discontinuing that plan nice)
                </p>
                <Image className="mx-auto my-5" src={"/mePage/my/mySites/notes.webp"} alt={""} width={650} height={48} />
                <hr className="w-7/8 mx-auto mb-15 border-1 border-[#815e53]" />

                <p>
                    Next was a number guessing game which I completely stole from Final Fantasy 11. I had acquired an odd appreciation for this minigame after hours of grinding boring ol abyssea for my empyrean. (If you dont know what any of that meant it doesnt matter) So I made a quick clone so I could tap in occasionally without playing the actual game.
                    <Image className="mx-auto my-5" src={"/mePage/my/mySites/treasure.webp"} alt={""} width={650} height={48} />
                </p>
                <hr className="w-7/8 mx-auto mb-15 border-1 border-[#815e53]" />

                <p>
                    Finally there was my-sy a name I came up with because I didn&apos;t want to type out my site. I wanted this to pretty much just be a collection of most of the things I have done and will do in the future. I actually cared how the mobile site for this one would look so I went for a mobile first approach and then scaled everything for desktop later. I wanted the design to be very simple but stand out a bit and the best approach I found for this was to do the background clouds. I really like just looking up at the clouds slowly moving through the sky; it&apos;s calming in a way. So it seemed like the perfect idea to have some slowly moving clouds throughout the background to have something interesting to look at while not taking away from the main content of the page. The main thing I learned from this site are that svg’s are very useful and very annoying to work with.
                    <Image className="mx-auto my-5" src={"/mePage/my/mySites/mysy.webp"} alt={""} width={650} height={48} />
                </p>
                <hr className="w-7/8 mx-auto mb-15 border-1 border-[#815e53]" />

                <p>
                    I&apos;ll probably update this site more but I just like making random websites. Sure wish I could get a job doing it though..
                </p>
            </div>

        </Post>
    )
}
export default MySites;