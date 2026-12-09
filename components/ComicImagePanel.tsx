import { View, StyleSheet, Image, ImageSourcePropType } from "react-native";
import { DEFAULT_STORY_THEME } from "@/constants/StoryThemes";

type ComicImagePanelProps = {
    image: ImageSourcePropType;
    backgroundColor?: string;
    borderColor?: string;
};

export function ComicImagePanel({
    image,
    backgroundColor = DEFAULT_STORY_THEME.imagePanelBg,
    borderColor = DEFAULT_STORY_THEME.imagePanelBorder,
}: ComicImagePanelProps) {
    return (
        <View style={[styles.container, { backgroundColor, borderColor }]}>
            <Image source={image} style={styles.image} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        minHeight: 70,
        borderWidth: 2,
        borderRadius: 10,
        shadowColor: 'black',
        shadowOpacity: 0.4,
        shadowOffset: { width: 15, height: 15 },
        elevation: 6,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 6,
    }
});