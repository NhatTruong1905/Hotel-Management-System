import { useContext } from "react"
import { View } from "react-native"
import { HotelUserContext } from "../../utils/contexts/HotelUserContext"
import AsyncStorage from "@react-native-async-storage/async-storage"
import MyStyles from "../../styles/MyStyles"
import { Avatar, Button, Card, Divider, Text } from "react-native-paper"

const User = () => {
    const [user, dispatch] = useContext(HotelUserContext)

    const logout = async () => {
        AsyncStorage.removeItem("token")
        dispatch({
            "type": "logout"
        })
    }

    if (user === null) return <Text>Không có khách hàng {user.first_name} {user.last_name}...</Text>

    return (
        <View style={[MyStyles.container, MyStyles.padding]}>

            <View style={{ alignItems: 'center', marginBottom: 30 }}>
                {user.avatar ? (
                    <Avatar.Image size={100} source={{ uri: user.avatar }} />
                ) : (
                    <Avatar.Text size={100} label={user.first_name?.[0] || "U"} />
                )}

                <Text variant="headlineMedium" style={[MyStyles.marginTop, MyStyles.fontWeight]}>{user.last_name} {user.first_name}</Text>

                <Text variant="bodyLarge" style={{ color: 'gray' }}>@{user.username}</Text>
            </View>

            <Card style={{ marginBottom: 20, backgroundColor: "#f8f8f8ff" }}>
                <Card.Content>
                    <Text>Email: {user.email || "Chưa cập nhật"}</Text>
                    <Divider style={{ marginVertical: 10 }} />
                    <Text>SĐT: {user.phone || "Chưa cập nhật"}</Text>
                    <Divider style={{ marginVertical: 10 }} />
                    <Text>Địa chỉ: {user.address || "Chưa cập nhật"}</Text>
                </Card.Content>
            </Card>
            <Button textColor="white" style={{backgroundColor: "#1976D2"}} mode="contained-tonal" icon="account" onPress={logout}>Đăng xuất</Button>
        </View>
    )

}

export default User