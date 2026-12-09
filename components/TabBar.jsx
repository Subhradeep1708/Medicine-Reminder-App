import { View, Pressable, Text } from 'react-native';
import { COLORS } from '../constants/color';
import { icons } from '../assets/icons';
import { useContext } from 'react';
import { ThemeContext } from '../utils/themeContext';  // your global ThemeContext

const TabBar = ({ state, descriptors, emitter, navigateToTab, navigation }) => {
    const { isDark } = useContext(ThemeContext); // get dark mode from RootLayout

    // Dynamic colors based on theme
    const backgroundColor = isDark ? '#1e1e1e' : '#fff';
    const shadowColor = isDark ? '#555' : COLORS.shadow;
    const activeColor = isDark ? '#bb86fc' : COLORS.primary;

    return (
        <View
            style={{ borderCurve: 'continuous', backgroundColor }}
            className="absolute bottom-6 flex-row justify-between py-4 rounded-[25px] mx-5 shadow-xl"
        >
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = (emitter ?? navigation)?.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event?.defaultPrevented) {
                        if (navigateToTab) {
                            navigateToTab(route.key);
                        } else {
                            navigation?.navigate(route.name, route.params);
                        }
                    }
                };

                const onLongPress = () => {
                    (emitter ?? navigation)?.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                return (
                    <Pressable
                        key={route.key}
                        android_ripple={null}
                        accessibilityState={isFocused ? { selected: true } : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarButtonTestID}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={{ flex: 1 }}
                        className={`flex-1 items-center justify-center gap-1`}
                    >
                        {icons[route.name]({ color: isFocused ? activeColor : shadowColor })}

                        <Text
                            style={{
                                color: isFocused ? activeColor : shadowColor,
                                fontSize: 14,
                                fontFamily: 'SpaceGrotesk-SemiBold',
                            }}
                        >
                            {label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};

export default TabBar;
