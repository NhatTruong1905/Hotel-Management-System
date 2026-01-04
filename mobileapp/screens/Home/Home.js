import { View } from "react-native";
import RoomGroup from "../../components/RoomGroups"
import RoomTypes from "../../components/RoomTypes";
import { useState } from "react";


const Home = () => {
    const [roomGroupId, setRoomGroupId] = useState(null);
    return (
        <>
            <RoomGroup  setRoomGroupId={setRoomGroupId} />
            <RoomTypes roomGroupId={roomGroupId} />
        </>
    )
}

export default Home;