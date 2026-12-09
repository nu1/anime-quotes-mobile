import { View, Text, StyleSheet } from "react-native";
import {
    DEFAULT_STORY_THEME,
    getReadableTextColor,
    isLightColor,
} from "@/constants/StoryThemes";

type ComicTextPanelProps = {
    text: string;
    showMoreText?: boolean;
    backgroundColor?: string;
    moreTextBackgroundColor?: string;
    textColor?: string;
    borderColor?: string;
};

export function ComicTextPanel({
    text,
    showMoreText,
    backgroundColor,
    moreTextBackgroundColor,
    textColor,
    borderColor,
}: ComicTextPanelProps) {
    const activeBackgroundColor = showMoreText
        ? (moreTextBackgroundColor ?? DEFAULT_STORY_THEME.synopsisPanelBg)
        : (backgroundColor ?? DEFAULT_STORY_THEME.quotePanelBg);
    const activeTextColor = textColor ?? getReadableTextColor(activeBackgroundColor);
    const activeBorderColor = borderColor ?? (showMoreText
        ? DEFAULT_STORY_THEME.synopsisBorderColor
        : DEFAULT_STORY_THEME.quoteBorderColor);
    const useLightTextShadow = isLightColor(activeTextColor);

    return (
        <View
            style={[
                styles.container,
                showMoreText ? styles.moreText : styles.lessText,
                { backgroundColor: activeBackgroundColor, borderColor: activeBorderColor },
            ]}
        >
            <Text
                style={[
                    styles.text,
                    useLightTextShadow && styles.lightTextShadow,
                    { color: activeTextColor },
                ]}
            >
                {text}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        minHeight: 70,
        shadowColor: 'black',
        shadowOpacity: 0.4,
        shadowOffset: { width: 15, height: 15 },
        elevation: 6,
        borderRadius: 10,
        borderWidth: 1,
    },
    text: {
        fontFamily: 'ComicNeue',
        fontSize: 20,
    },
    lightTextShadow: {
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 1,
    },
    moreText: {
        maxHeight: 500,
    },
    lessText: {
        maxHeight: 300,
    }
});