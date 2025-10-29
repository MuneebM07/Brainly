import { ShareIcon } from "./icons/ShareIcon";

interface CardProps {
    title: string,
    link: string,
    type: "twitter" | "youtube"
}

function getYoutubeEmbedUrl(url: string): string {
    // Extract video ID from various YouTube URL formats
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    
    if (match && match[1]) {
        return `https://www.youtube.com/embed/${match[1]}`;
    }
    
    // If already an embed URL or can't parse, return as is
    return url;
}

export function Card({ title, link, type }: CardProps) {
    if (!link) return null;
    
    return <div >
        <div className=" b-g-white rounded-md border-gray-200 max-w-72 border min-h-48 min-w-72 ">
            <div className="flex justify-between " >
                <div className="flex items-center text-md" >
                    <div className="text-gray-500 pr-2" >
                        <ShareIcon />
                    </div>
                    {title}
                </div>
                <div className="flex items-center">
                    <div className="pr-2  text-gray-500">
                        <a href={link} target="_blank">
                            <ShareIcon/>
                        </a>
                        <ShareIcon />
                    </div>
                </div>
            </div>


            <div className="pt-4">
                {type === "youtube" && <iframe 
                    className="w-full" 
                    width="100%" 
                    height="200"
                    src={getYoutubeEmbedUrl(link)}
                    title="YouTube video player"
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen>
                </iframe>}

                {type === "twitter" && <blockquote className="twitter-tweet">
                    <a href={link.replace("x.com", "twitter.com")}></a>
                </blockquote>}


            </div>
        </div>
    </div>
}