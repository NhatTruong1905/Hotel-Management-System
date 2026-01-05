import { ScrollView, Text, View } from "react-native"
import MyStyles from "../../styles/MyStyles"
import { Button, HelperText, TextInput } from "react-native-paper"
import APIs, { authAPIs, endpoints } from "../../utils/APIs"
import { useContext, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { HotelUserContext } from "../../utils/contexts/HotelUserContext"
import { CLIENT_ID, CLIENT_SECRET } from '@env';

const Login = () => {
    const info = [{
        title: "Tên đăng nhập",
        field: "username",
        icon: "text"
    }, {
        title: "Mật khẩu",
        field: "password",
        icon: "eye",
        secureTextEntry: true
    }]

    const [user, setUser] = useState({})
    const [errMsg, setErrMsg] = useState()
    const [loading, setLoading] = useState(false);
    const [, dispatch] = useContext(HotelUserContext)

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
                form.append('client_id', CLIENT_ID);
                form.append('client_secret', CLIENT_SECRET);
                form.append('grant_type', 'password');

                console.info(form)

                let res = await APIs.post(endpoints['login'], form, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                })
                console.info(res.data)
                console.info(res.data.access_token)
                console.info("===========TEST 1")

                await AsyncStorage.setItem('token', res.data.access_token)


                setTimeout(async () => {
                    let user = await authAPIs(res.data.access_token).get(endpoints['current-user'])
                    console.info("=========== TEST 2")
                    console.info(user.data)

                    dispatch({
                        'type': 'login',
                        'payload': user.data
                    })
                }, 500)

            } catch (ex) {
                if (ex.response) {
                    if (ex.response.status === 400) {
                        setErrMsg("Username hoặc password không đúng")
                        console.error(ex.response.data)
                    }
                }
            } finally {
                setLoading(false)
            }
        }
    }

    return (
        <View style={MyStyles.padding}>
            <Text style={MyStyles.title}>ĐĂNG NHẬP</Text>
            <ScrollView>

                <HelperText type="error" visible={errMsg}>
                    {errMsg}
                </HelperText>

                {info.map(i => <TextInput key={i.field}
                    style={MyStyles.margin}
                    value={user[i.field]}
                    onChangeText={t => setUser({ ...user, [i.field]: t })}
                    label={i.title}
                    secureTextEntry={i.secureTextEntry}
                    right={<TextInput.Icon icon={i.icon} />}
                />)}

                <Button loading={loading} disabled={loading} icon="login" mode="contained" onPress={login}>Đăng nhập</Button>

            </ScrollView>
        </View>
    )
}

export default Login