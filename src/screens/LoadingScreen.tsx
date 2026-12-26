import {Image} from "expo-image";
import React, {useEffect, useState} from "react";
import {Platform, StyleSheet, View} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import {AppText} from "@/ui/components";
import {useAppTheme} from "@/ui/theme";

/** Width of the image on the native splash screen, see `app.json`. */
const SPLASH_IMAGE_WIDTH = 200;
const PICTURE_SIZE = Platform.isTV ? 480 : 220;

/**
 * What Pufik does while the app loads. The first picture is the one of the
 * native splash screen. On a slow connection he falls asleep in the end.
 */
const PICTURES = [
  require("../../assets/images/pufik/awake.jpg"),
  require("../../assets/images/pufik/peeking.jpg"),
  require("../../assets/images/pufik/happy.jpg"),
  require("../../assets/images/pufik/curious.jpg"),
  require("../../assets/images/pufik/sleeping.jpg"),
];
const PICTURE_DURATION = 1600;
const PICTURE_TRANSITION = 300;

const BREATH_SCALE = 1.03;
const BREATH_DURATION = 1200;

export default function LoadingScreen() {
  const {theme, reduceMotion} = useAppTheme();
  const [picture, setPicture] = useState(0);
  // The native splash screen shows the same picture in a smaller size, so it
  // grows out of that size instead of jumping to the new one.
  const scale = useSharedValue(
    reduceMotion ? 1 : SPLASH_IMAGE_WIDTH / PICTURE_SIZE,
  );

  useEffect(() => {
    if (picture === PICTURES.length - 1) {
      return;
    }

    const timer = setTimeout(() => setPicture(picture + 1), PICTURE_DURATION);
    return () => clearTimeout(timer);
  }, [picture]);

  useEffect(() => {
    if (reduceMotion) {
      scale.value = 1;
      return;
    }

    const breath = {
      duration: BREATH_DURATION,
      easing: Easing.inOut(Easing.quad),
    };
    scale.value = withSequence(
      withTiming(1, {duration: 450, easing: Easing.out(Easing.back(1.4))}),
      withRepeat(withTiming(BREATH_SCALE, breath), -1, true),
    );
  }, [reduceMotion, scale]);

  const pictureStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <View
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Animated.View style={pictureStyle}>
        <Image
          source={PICTURES[picture]}
          style={styles.picture}
          transition={reduceMotion ? 0 : PICTURE_TRANSITION}
        />
      </Animated.View>
      <AppText
        style={[styles.text, Platform.isTV ? styles.textTV : undefined]}
        variant={Platform.isTV ? "display" : "titleLarge"}>
        {"Pufik Tube"}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  picture: {
    width: PICTURE_SIZE,
    height: PICTURE_SIZE,
    // The same corners as in the splash image.
    borderRadius: PICTURE_SIZE * 0.225,
  },
  text: {
    marginTop: 10,
  },
  textTV: {
    marginTop: 28,
  },
});
