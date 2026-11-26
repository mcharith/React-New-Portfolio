import {Link} from "react-router-dom";
import {ArrowLeft} from "lucide-react";
import {StarBackground} from "@/component/StarBackground.jsx";

export const NotFound = () => {
    return (
        <div className="relative isolate flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
            <StarBackground/>
            <p className="font-display text-[7rem] sm:text-[10rem] font-bold leading-none text-gradient">404</p>
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold">Lost in space</h1>
            <p className="mt-3 max-w-md text-muted-foreground">
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <Link to="/" className="cosmic-button mt-8">
                <ArrowLeft size={18}/>
                Back to Home
            </Link>
        </div>
    );
};
