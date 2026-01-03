const { StyleSheet } = require("react-native");

export default StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 60
    },
    row : {
        flexDirection: "row",
        flexWrap: "wrap"
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 50
    },
    padding: {
        padding: 5
    },
    margin: {
        margin: 5
    },
    marginText: {
        margin: 2
    },
    textBold: {
        fontWeight: "bold"
    },
    gap: {
        gap: 8
    },
    alignItems: {
        alignItems: "center"
    }
})