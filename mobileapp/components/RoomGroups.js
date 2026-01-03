import React, { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { Chip, Divider } from "react-native-paper";
import APIs, { endpoints } from "../utils/APIs";
import MyStyles from "../styles/MyStyles";

const RoomGroup = ({ setRoomTypeId, setRoomGroupId }) => {
    const [roomGroups, setRoomGroups] = useState([]);
    const [selectedGroupId, setSelectedGroupId] = useState(null);
    const [selectTypeId, setSelectedTypeId] = useState(null);

    const loadGroups = async () => {
        try {
            let res = await APIs.get(endpoints["room-types"]);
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
        setRoomTypeId(null);
        setSelectedTypeId(null);
    }

    const changeTypeId = (id) => {
        setSelectedTypeId(id);
        setRoomTypeId(id);
    }

    const types = []
    if (selectedGroupId === null) {
        roomGroups.forEach(g => {
            types.push(...g.types);
        })
    }
    else {
        types.push(...roomGroups.find(g => g.id === selectedGroupId).types);
    }

    return (
        <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[MyStyles.padding, {paddingBottom: 1}]}>
                <Chip onPress={() => changeGroupId(null)} style={{marginRight: 10,}} selected={selectedGroupId === null} >Tất cả</Chip>
                {roomGroups.map((group, i) => <Chip key={`group-${group.id}-${i}`} onPress={() => changeGroupId(group.id)} style={[MyStyles.textBold, {marginRight: 10}]} selected={selectedGroupId === group.id} >{group.name}</Chip>)}
            </ScrollView>

            <Divider style={[MyStyles.margin]} />

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[MyStyles.padding, {paddingVertical: 1}]}>
                <Chip onPress={() => changeTypeId(null)} style={{marginRight: 8,}} selected={selectTypeId === null} >Tất cả</Chip>
                {types.map((detail, i) => <Chip key={`detail-${detail.id}-${i}`} onPress={() => changeTypeId(detail.id)} style={{marginRight: 8,}} selected={selectTypeId === detail.id} >{detail.name}</Chip>)}
            </ScrollView>
        </View>
    );
};

export default RoomGroup;