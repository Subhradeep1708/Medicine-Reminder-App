// import CircularProgress from 'react-native-circular-progress-indicator';
// import { View } from 'react-native';
// import { useContext } from 'react';
// import PropTypes from 'prop-types';
// import { ThemeContext } from '../utils/themeContext'; // your ThemeContext
// import { MEDICINE_CONSTANTS, THEME_COLORS } from '../constants/medicine';

// /**
//  * CircularProgressBar - Displays a circular progress indicator for medication adherence
//  * @param {number} currentDoses - Number of doses taken (default: 7)
//  * @param {number} totalDoses - Total number of doses required (default: 10)
//  */
// const CircularProgressBar = ({
//     currentDoses = MEDICINE_CONSTANTS.PROGRESS.DEFAULT_CURRENT_DOSES,
//     totalDoses = MEDICINE_CONSTANTS.PROGRESS.DEFAULT_TOTAL_DOSES
// }) => {
//     const { isDark } = useContext(ThemeContext); // correct name from RootLayout
//     const progressPercentage = Math.round((currentDoses / totalDoses) * 100);

//     return (
//         <View className="font-spaceSemiBold justify-center p-8 pb-12">

//             <CircularProgress
//                 value={progressPercentage}
//                 progressValueStyle={{
//                     fontSize: MEDICINE_CONSTANTS.UI.FONT_SIZE.title,
//                     fontFamily: 'SpaceGrotesk-SemiBold',
//                     color: isDark ? THEME_COLORS.DARK.text : THEME_COLORS.LIGHT.text
//                 }}
//                 inActiveStrokeColor="#fff"
//                 inActiveStrokeOpacity={0.2}
//                 valueSuffix="%"
//                 duration={MEDICINE_CONSTANTS.PROGRESS.ANIMATION_DURATION}
//                 radius={MEDICINE_CONSTANTS.PROGRESS.RADIUS}
//                 activeStrokeColor="#fff"
//                 activeStrokeWidth={MEDICINE_CONSTANTS.PROGRESS.STROKE_WIDTH}
//                 inActiveStrokeWidth={MEDICINE_CONSTANTS.PROGRESS.STROKE_WIDTH}
//                 title={`${currentDoses} of ${totalDoses} doses`}
//                 titleFontSize={MEDICINE_CONSTANTS.UI.FONT_SIZE.subtitle}
//                 titleStyle={{
//                     fontFamily: 'SpaceGrotesk-SemiBold',
//                     color: isDark ? THEME_COLORS.DARK.text : THEME_COLORS.LIGHT.text
//                 }}
//                 rotation={-90}
//             />

//             {/* <CircularProgress
//                 value={progressPercentage}
//                 progressValueStyle={{
//                     fontSize: MEDICINE_CONSTANTS.UI.FONT_SIZE.title,
//                     fontFamily: 'SpaceGrotesk-SemiBold',
//                     color: isDark ? THEME_COLORS.DARK.text : THEME_COLORS.LIGHT.text
//                 }}
//                 // inActiveStrokeColor={isDark ? THEME_COLORS.DARK.inactive_stroke : THEME_COLORS.LIGHT.inactive_stroke}
//                 inActiveStrokeColor='#fff'
//                 inActiveStrokeOpacity={0.2}
//                 valueSuffix={'%'}
//                 duration={MEDICINE_CONSTANTS.PROGRESS.ANIMATION_DURATION}
//                 radius={MEDICINE_CONSTANTS.PROGRESS.RADIUS}
//                 // activeStrokeColor={isDark ? THEME_COLORS.DARK.active_stroke : THEME_COLORS.LIGHT.active_stroke}
//                 activeStrokeColor='#fff'
//                 activeStrokeWidth={MEDICINE_CONSTANTS.PROGRESS.STROKE_WIDTH}
//                 inActiveStrokeWidth={MEDICINE_CONSTANTS.PROGRESS.STROKE_WIDTH}
//                 title={`${currentDoses} of ${totalDoses} doses`}
//                 titleFontSize={MEDICINE_CONSTANTS.UI.FONT_SIZE.subtitle}
//                 titleStyle={{
//                     fontFamily: 'SpaceGrotesk-SemiBold',
//                     color: isDark ? THEME_COLORS.DARK.text : THEME_COLORS.LIGHT.text
//                 }}
//                 rotation={-90}
//             /> */}
//         </View>
//     );
// };

// CircularProgressBar.propTypes = {
//     currentDoses: PropTypes.number,
//     totalDoses: PropTypes.number,
// };

// export default CircularProgressBar;


import CircularProgress from 'react-native-circular-progress-indicator';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import { MEDICINE_CONSTANTS } from '../constants/medicine';

const CircularProgressBar = ({
    currentDoses = MEDICINE_CONSTANTS.PROGRESS.DEFAULT_CURRENT_DOSES,
    totalDoses = MEDICINE_CONSTANTS.PROGRESS.DEFAULT_TOTAL_DOSES
}) => {
    const progressPercentage = totalDoses > 0
        ? Math.round((currentDoses / totalDoses) * 100)
        : 0;

    const radius = MEDICINE_CONSTANTS.PROGRESS.RADIUS;

    return (
        <View className="items-center justify-center p-8 pb-12">

            {/* Animated circular ring */}
            <View
                style={{
                    width: radius * 2,
                    height: radius * 2,
                    position: 'relative',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <CircularProgress
                    value={progressPercentage}
                    radius={radius}
                    duration={MEDICINE_CONSTANTS.PROGRESS.ANIMATION_DURATION}
                    activeStrokeColor="#fff"
                    inActiveStrokeColor="#fff"
                    inActiveStrokeOpacity={0.2}
                    activeStrokeWidth={MEDICINE_CONSTANTS.PROGRESS.STROKE_WIDTH}
                    inActiveStrokeWidth={MEDICINE_CONSTANTS.PROGRESS.STROKE_WIDTH}
                    rotation={-90}
                    showProgressValue={false}
                />

                {/* Native Android-compatible percentage text */}
                <View
                    pointerEvents="none"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Text
                        style={{
                            color: '#fff',
                            fontSize: MEDICINE_CONSTANTS.UI.FONT_SIZE.title,
                            fontWeight: '600',
                            fontFamily: 'SpaceGrotesk-SemiBold',
                        }}
                    >
                        {progressPercentage}%
                    </Text>
                    <Text
                        style={{
                            color: '#fff',
                            fontSize: MEDICINE_CONSTANTS.UI.FONT_SIZE.subtitle,

                            fontFamily: 'SpaceGrotesk-SemiBold',
                        }}
                    >
                        {currentDoses} of {totalDoses} doses
                    </Text>
                </View>
            </View>

            {/* Native dose count text */}


        </View>
    );
};

CircularProgressBar.propTypes = {
    currentDoses: PropTypes.number,
    totalDoses: PropTypes.number,
};

export default CircularProgressBar;

