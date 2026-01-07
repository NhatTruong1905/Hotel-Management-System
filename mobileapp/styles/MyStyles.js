const { StyleSheet } = require("react-native");

export default StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 60
    },
    row: {
        flexDirection: "row",
        flexWrap: "wrap"
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 50
    },
    padding: {
        padding: 10
    },
    margin: {
        margin: 8
    },
    marginText: {
        margin: 2
    },
    marginTop: {
        marginTop: 10
    },
    fontWeight: {
        fontWeight: "bold"
    },
    textBold: {
        fontWeight: "bold"
    },
    gap: {
        gap: 8
    },
    alignItems: {
        alignItems: "center"
    },
    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: "blue",
        alignSelf: "center"
    }, avatarCustomer: {
        width: 80,
        height: 80,
        borderRadius: 50
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: "white"
    },
    badgeText: {
        fontWeight: "600",
        fontSize: 13
    },
    price: {
        fontWeight: "bold",
        fontSize: 16
    },
    flex: {
        flex: 1
    },
    justifyContent: {
        justifyContent: "center"
    },
    borderRadius: {
        borderRadius: 8
    }
})