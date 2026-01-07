import React, { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { Chip, Divider } from "react-native-paper";
import APIs, { endpoints } from "../utils/APIs";
import MyStyles from "../styles/MyStyles";

const RoomGroup = ({ setRoomGroupId }) => {
    const [roomGroups, setRoomGroups] = useState([]);
    const [selectedGroupId, setSelectedGroupId] = useState(null);

    const loadGroups = async () => {
        try {
            let res = await APIs.get(endpoints["room-groups"]);
            setRoomGroups(res.data);
        } catch (error) {
            console.log("Error loading room types:", error);
        }
    };

    useEffect(() => {
        loadGroups();
    }, []);

    const changeGroupId = (id) => {
        setSelectedGroupId(id);
        setRoomGroupId(id);
    }


    return (
        <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[MyStyles.padding, {paddingBottom: 1}]}>
                <Chip onPress={() => changeGroupId(null)} style={{marginRight: 10, backgroundColor: "#e0e0e0"}} selected={selectedGroupId === null} >Tất cả</Chip>
                {roomGroups.map((group, i) => <Chip key={`group-${group.id}-${i}`} onPress={() => changeGroupId(group.id)} style={[MyStyles.textBold, {marginRight: 10, backgroundColor: "#e0e0e0"}]} selected={selectedGroupId === group.id} >{group.name}</Chip>)}
            </ScrollView>

        </View>
    );
};

export default RoomGroup;