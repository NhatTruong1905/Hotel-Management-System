import { ScrollView, Text, View } from "react-native"
import MyStyles from "../../styles/MyStyles"
import { TextInput } from "react-native-paper"

const Register = () => {
    const info = [{
        
    }]


    return (
        <View style={MyStyles.padding}>
            <Text style={MyStyles.title}>ĐĂNG KÝ KHÁCH HÀNG</Text>
            <ScrollView>
                <TextInput
                    label="Password"
                    secureTextEntry
                    right={<TextInput.Icon icon="eye" />}
                />
            </ScrollView>
        </View>
    )
}

export default Register