import RoomGroup from "../../components/RoomGroups"
import Room from "../../components/Rooms";
import { useState } from "react";


const Home = () => {
    const [roomTypeId, setRoomTypeId] = useState(null);
    const [roomGroupId, setRoomGroupId] = useState(null);
    return (
        <>

            {/* <RoomGroup setRoomTypeId={setRoomTypeId} setRoomGroupId={setRoomGroupId} /> */}
            {/* <Room roomTypeId={roomTypeId} roomGroupId={roomGroupId} /> */}

        </>
    )
}

export default Home;