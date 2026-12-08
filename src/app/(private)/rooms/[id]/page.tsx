import {Suspense} from "react";
import RoomDetails from "@/components/Rooms/RoomDetails";

const Page = () => {
    return (
        <div>
            <Suspense fallback={<p>Loading...</p>}>
                <RoomDetails/>
            </Suspense>
            </div>
    );
};

export default Page;