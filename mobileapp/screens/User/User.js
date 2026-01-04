import { useContext } from "react"
import { Button, View } from "react-native"
import { UserContext } from "../../utils/contexts/UserContext"
import AsyncStorage from "@react-native-async-storage/async-storage"

const User = () => {
    const [, dispatch] = useContext(UserContext)

    const logout = async () => {
        AsyncStorage.removeItem("token")
        dispatch({
            "type": "logout"
        })
    }


    return (
        <View style={MyStyles.padding}>
            <Text style={MyStyles.title}>PROFILE</Text>

            <Button mode="contained-tonal" icon="account" onPress={logout}>Đăng xuất</Button>
        </View>
    )

}

export default User