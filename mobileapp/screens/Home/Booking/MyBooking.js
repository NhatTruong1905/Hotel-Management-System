import { useEffect, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import APIs, { authAPIs, endpoints } from "../../../utils/APIs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MyStyles from "../../../styles/MyStyles";
import { ActivityIndicator, IconButton } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

const MyBooking = () => {
	const [bookings, setBookings] = useState([]);
	const [loading, setLoading] = useState(false);
	const [reload, setReload] = useState(false);
	const nav = useNavigation();


	const loadBookings = async () => {
		try {
			setLoading(true);
			const token = await AsyncStorage.getItem("token");
			const res = await authAPIs(token).get(endpoints["bookings"]);
			setBookings(res.data);
		}
		catch (err) {
			console.log(err);
		}
		finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		loadBookings();
		setReload(false);
	}, [reload])

	const renderItem = ({ item }) => (
		<TouchableOpacity onPress={() => nav.navigate("BookingDetail", {data: item})}>
			<View style={[MyStyles.margin, MyStyles.padding, {backgroundColor: '#fff', borderRadius: 12}]}>
				<View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
					<Text style={{ fontWeight: 'bold', fontSize: 16 }}>
						Trạng thái: <Text style={{ color: '' }}>{item.status}</Text>
					</Text>
				</View>

				<Text style={{ fontSize: 12, marginBottom: 5}}>
					<Text style={{ fontWeight: '600' }}>Ngày tạo:</Text> {item.created_date}
				</Text>

				{item.status_id === 1 &&
				<View style={{ backgroundColor: '#7370701a', padding: 8, borderRadius: 6, marginBottom: 12 }}>
					<Text style={{ fontSize: 13, fontStyle: 'italic', lineHeight: 18 }}>
						Sau 30 phút từ <Text style={{fontWeight: 'bold'}}>{item.created_date}</Text> nếu không thanh toán, booking này sẽ bị huỷ.
					</Text>
				</View>
				}

				<View style={{ gap: 6 }}>
					<Text style={{ fontSize: 15}}>
						<Text style={{ fontWeight: '600' }}>Khách hàng:</Text> {item.customer.full_name}
					</Text>
					
					<View style={{ flexDirection: 'row', marginTop: 4 }}>
						<View style={{ flex: 1 }}>
							<Text style={{ fontSize: 12, textTransform: 'uppercase' }}>Check-in</Text>
							<Text style={{ fontSize: 14, fontWeight: '500' }}>{item.check_in}</Text>
						</View>
						
						<View style={{ flex: 1 }}>
							<Text style={{ fontSize: 12, textTransform: 'uppercase' }}>Check-out</Text>
							<Text style={{ fontSize: 14, fontWeight: '500' }}>{item.check_out}</Text>
						</View>
					</View>
				</View>
			</View>
		</TouchableOpacity>
    );

	const EmptyBooking = () => (
		<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100, paddingHorizontal: 40 }}>
			<Text style={{ fontSize: 18, fontWeight: '700', color: '#333', marginBottom: 8 }}>Chưa có booking nào!</Text>
			<Text style={{ fontSize: 14, color: '#777', textAlign: 'center', lineHeight: 20}}>
				Có vẻ như bạn chưa thực hiện đặt phòng nào. Hãy khám phá các phòng trống và bắt đầu chuyến đi của mình nhé.
			</Text>
		</View>
	);

    return (
        <View style={[MyStyles.padding, MyStyles.justifyContent, {marginBottom: 30}]}>
            <FlatList
                data={bookings}
                renderItem={renderItem}
				ListEmptyComponent={() => <EmptyBooking />}
				contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
				refreshControl={
					<RefreshControl
						refreshing={loading} 
						onRefresh={() => setReload(true)}
					/>
				}
            />
        </View>
    );
}

export default MyBooking;


