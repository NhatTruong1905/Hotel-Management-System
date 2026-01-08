import { ScrollView, Text, TouchableOpacity, View } from "react-native"
import MyStyles from "../../styles/MyStyles"
import { Button, Card, HelperText, TextInput } from "react-native-paper"
import APIs, { authAPIs, endpoints } from "../../utils/APIs"
import { useContext, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { HotelUserContext } from "../../utils/contexts/HotelUserContext"
import { useNavigation } from "@react-navigation/native"

const Login = () => {
    const info = [{
        title: "Tên đăng nhập",
        field: "username",
        icon: "account-outline"
    }, {
        title: "Mật khẩu",
        field: "password",
        icon: "lock-outline",
        secureTextEntry: true
    }]

    const [user, setUser] = useState({})
    const [errMsg, setErrMsg] = useState()
    const [loading, setLoading] = useState(false);
    const [, dispatch] = useContext(HotelUserContext);
    const nav = useNavigation();

    fetch(``)
    
    const validate = () => {
        for (let i of info) {
            if (!user[i.field]) {
                setErrMsg(`Vui lòng nhập ${i.title}`);
                return false;
            }
        }

        if (!user.password) {
            setErrMsg("Mật khẩu không khớp")
            return false
        }

        if (user.username.includes(' ')) {
            setErrMsg("Tên đăng nhập không được chứa khoảng trắng");
            return false;
        }

        setErrMsg(null)
        return true
    }

    const login = async () => {
        if (validate() === true) {
            try {
                setLoading(true)

                const form = new FormData();
                form.append('username', user.username);
                form.append('password', user.password);


                let res = await APIs.post(endpoints['login'], form, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                })

                await AsyncStorage.setItem('token', res.data.access_token)


                setTimeout(async () => {
                    let user = await authAPIs(res.data.access_token).get(endpoints['current-user'])

                    dispatch({
                        'type': 'login',
                        'payload': user.data
                    })
                }, 500)

            } catch (ex) {
                if (ex.response) {
                    if (ex.response.data.error) {
                        console.log(ex.response.data.error);
                        setErrMsg("Username hoặc password sai! Vui lòng thử lại!")
                    }
                    else {
                        console.log(ex.response)
                        setErrMsg("Đăng nhập thất bại");
                    }
                }
            } finally {
                setLoading(false)
            }
        }
    }

    return (

        <View style={[MyStyles.container, { justifyContent: "center" }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Card style={{ margin: 16, padding: 16, backgroundColor: "#f8f8f8ff" }}>
                    <Card.Content>
                        <Text style={{ textAlign: "center", marginBottom: 20 }}>ĐĂNG NHẬP</Text>

                        <HelperText type="error" visible={!!errMsg}>
                            {errMsg}
                        </HelperText>

                        {info.map(i => (
                            <TextInput
                                key={i.field}
                                mode="outlined"
                                style={{ marginBottom: 12 }}
                                value={user[i.field]}
                                onChangeText={t =>
                                    setUser({ ...user, [i.field]: t })
                                }
                                label={i.title}
                                secureTextEntry={i.secureTextEntry}
                                left={<TextInput.Icon icon={i.icon} />}
                            />
                        ))}

                        <Button
                            loading={loading}
                            disabled={loading}
                            icon="login"
                            mode="contained"
                            style={{ marginTop: 16, paddingVertical: 6, backgroundColor: "#1976D2" }}
                            onPress={login}
                        >
                            Đăng nhập
                        </Button>

                        <View style={[MyStyles.row, MyStyles.marginTop, MyStyles.justifyContent]}>
                            <Text style={{ color: "" }} >Chưa có tài khoản?</Text>
                            <TouchableOpacity onPress={() => nav.navigate("Register")} ><Text style={{color: "#1976D2"}} > Đăng ký</Text></TouchableOpacity>
                        </View>
                    </Card.Content>
                </Card>
            </ScrollView>
        </View>
    )
}

export default Login