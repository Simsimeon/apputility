import { View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'


const Safescreen = ({ children }) => {
    const insert = useSafeAreaInsets()

    return (
        <View style={{ paddingBottom: insert.bottom, flex: 1, backgroundColor: "#111" }}>
            {children}
        </View>
    )
}

export default Safescreen