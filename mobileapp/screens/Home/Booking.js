import { useState } from "react";
import { View, Text, Image, TouchableOpacity, TextInput, FlatList } from "react-native";
import MyStyles from "../../styles/MyStyles";

const Booking = () => {
    const roomData = {
        name: "Phòng Deluxe Hướng Biển",
        price: 1500000,
        image: "https://via.placeholder.com/300x200",
        capacity: 2,
        beds: 1
    };

    const services = [
        { id: 1, name: "Ăn sáng tại phòng", price: 200000 },
        { id: 2, name: "Dịch vụ Spa", price: 500000 },
        { id: 3, name: "Đưa đón sân bay", price: 300000 }
    ];

    const [note, setNote] = useState("");

    // --- 1. PHẦN ĐẦU TRANG (Header) ---
    const renderHeader = () => (
        <View>
            {/* Thông tin phòng */}
            <View style={{ marginBottom: 20 }}>
                <Image source={{ uri: roomData.image }} style={{ width: "100%", height: 180, borderRadius: 10, marginBottom: 12}}/>
                <Text style={[MyStyles.textBold, { fontSize: 18, marginBottom: 4 }]}>{roomData.name}</Text>
                <Text style={[MyStyles.price, { marginBottom: 4 }]}>{roomData.price.toLocaleString()}đ / ngày</Text>
                <Text style={{ color: "#666" }}>{roomData.capacity} Người | {roomData.beds} Giường</Text>
            </View>

            {/* Thông tin lưu trú */}
            <View style={{ marginBottom: 20 }}>
                <Text style={[MyStyles.textBold, { marginBottom: 12 }]}>Thông tin lưu trú</Text>
                <View style={[MyStyles.row, { marginBottom: 12 }]}>
                    <View style={{flex: 1, marginRight: 8, borderWidth: 1, borderRadius: 8, padding: 10, borderColor: '#ddd'}}>
                        <Text style={{ color: "#777" }}>Nhận phòng</Text>
                        <Text style={MyStyles.textBold}>10/01/2026</Text>
                    </View>
                    <View style={{flex: 1, borderWidth: 1, borderRadius: 8, padding: 10, borderColor: '#ddd'}}>
                        <Text style={{ color: "#777" }}>Trả phòng</Text>
                        <Text style={MyStyles.textBold}>12/01/2026</Text>
                    </View>
                </View>
            </View>

            <Text style={[MyStyles.textBold, { marginBottom: 12 }]}>Dịch vụ bổ sung</Text>
        </View>
    );

    // --- 2. PHẦN CUỐI TRANG (Footer) ---
    const renderFooter = () => (
        <View style={{ marginTop: 20, marginBottom: 40 }}>
            <Text style={[MyStyles.textBold, { marginBottom: 12 }]}>Thông tin khách hàng</Text>
            
            <TextInput
                style={{ marginBottom: 12, borderWidth: 1, borderRadius: 8, padding: 10, borderColor: '#ddd', backgroundColor: '#f9f9f9' }}
                value="Nguyễn Văn A"
                editable={false}
            />

            <TextInput
                style={{ marginBottom: 12, borderWidth: 1, borderRadius: 8, padding: 10, borderColor: '#ddd', backgroundColor: '#f9f9f9' }}
                value="0901234567"
                editable={false}
            />

            <TextInput
                style={{ borderWidth: 1, borderRadius: 8, padding: 10, height: 80, borderColor: '#ddd' }}
                placeholder="Ghi chú đặc biệt..."
                multiline
                onChangeText={setNote}
            />
        </View>
    );

    return (
        <View style={[MyStyles.container, { flex: 1, backgroundColor: '#fff' }]}>
            
            {/* --- PHẦN CỐ ĐỊNH PHÍA TRÊN --- */}
            <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
                {/* Thông tin phòng */}
                <View style={{ flexDirection: 'row', marginBottom: 15 }}>
                    <Image source={{ uri: roomData.image }} style={{ width: 100, height: 70, borderRadius: 8 }}/>
                    <View style={{ marginLeft: 12, flex: 1 }}>
                        <Text style={[MyStyles.textBold, { fontSize: 16 }]}>{roomData.name}</Text>
                        <Text style={MyStyles.price}>{roomData.price.toLocaleString()}đ</Text>
                    </View>
                </View>

                {/* Thông tin lưu trú */}
                <View style={[MyStyles.row, { marginBottom: 10 }]}>
                    <View style={{ flex: 1, marginRight: 8, padding: 8, backgroundColor: '#f5f5f5', borderRadius: 6 }}>
                        <Text style={{ fontSize: 11, color: '#777' }}>Nhận phòng</Text>
                        <Text style={{ fontWeight: '600' }}>10/01/2026</Text>
                    </View>
                    <View style={{ flex: 1, padding: 8, backgroundColor: '#f5f5f5', borderRadius: 6 }}>
                        <Text style={{ fontSize: 11, color: '#777' }}>Trả phòng</Text>
                        <Text style={{ fontWeight: '600' }}>12/01/2026</Text>
                    </View>
                </View>

                <Text style={[MyStyles.textBold, { marginTop: 5 }]}>Dịch vụ bổ sung</Text>
            </View>

            {/* --- PHẦN CUỘN (Chỉ cuộn dịch vụ) --- */}
            <FlatList
                data={services}
                keyExtractor={(item) => item.id.toString()}
                style={{ flex: 1 }} // Chiếm không gian còn lại giữa Header và Footer
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <View style={[MyStyles.row, MyStyles.alignItems, { marginBottom: 15 }]}>
                        <View style={{ width: 22, height: 22, borderWidth: 1, borderRadius: 4, marginRight: 12, borderColor: '#ccc' }} />
                        <Text style={{ flex: 1, fontSize: 15 }}>{item.name}</Text>
                        <Text style={[MyStyles.price, { fontSize: 14 }]}>+{item.price.toLocaleString()}đ</Text>
                    </View>
                )}
            />

            {/* --- PHẦN CỐ ĐỊNH PHÍA DƯỚI (Khách hàng & Thanh toán) --- */}
            <View style={{ padding: 16, borderTopWidth: 1, borderColor: '#eee' }}>
                <Text style={[MyStyles.textBold, { marginBottom: 8 }]}>Ghi chú</Text>
                <TextInput
                    style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, height: 50, marginBottom: 15 }}
                    placeholder="Ghi chú thêm cho khách sạn..."
                    multiline
                    onChangeText={setNote}
                />

                <View style={[MyStyles.row, MyStyles.alignItems, { justifyContent: "space-between" }]}>
                    <View>
                        <Text style={{ color: "#777", fontSize: 12 }}>Tổng thanh toán</Text>
                        <Text style={[MyStyles.price, { fontSize: 20 }]}>3,200,000đ</Text>
                    </View>

                    <TouchableOpacity style={{ backgroundColor: "#1976D2", paddingHorizontal: 25, paddingVertical: 14, borderRadius: 10 }}>
                        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>ĐẶT PHÒNG</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    );
};

export default Booking;