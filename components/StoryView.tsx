import { StyleSheet, TouchableOpacity, View } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { ComicImagePanel } from "./ComicImagePanel";
import { ComicTextPanel } from "./ComicTextPanel";
import { AwesomeButton } from "./AwesomeButton";
import { getStoryTheme, type StoryTheme } from "@/constants/StoryThemes";

export default function StoryView({ story, theme }: { story: any; theme?: StoryTheme }) {
    const [showSynopsis, setShowSynopsis] = useState(false);

    const storySeed =
        story?.storyId ?? story?._id ?? story?.id ?? `${story?.title ?? ''}|${story?.quote ?? ''}`;
    const activeTheme = useMemo(() => theme ?? getStoryTheme(storySeed), [theme, storySeed]);

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={activeTheme.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.background}
            />
            <AwesomeButton onPress={() => { }} colors={activeTheme.titleButton} style={styles.button}>{story.title}</AwesomeButton>
            {!showSynopsis ?
                <View style={styles.image}>
                    <ComicImagePanel
                        image={{ uri: story.characterThumbnailUrl }}
                        backgroundColor={activeTheme.imagePanelBg}
                        borderColor={activeTheme.imagePanelBorder}
                    />
                </View>
                : null}
            <View style={styles.space} />
            <TouchableOpacity onPress={() => setShowSynopsis(!showSynopsis)}>
                <View style={styles.text}>
                    <ComicTextPanel
                        showMoreText={showSynopsis}
                        text={showSynopsis ? story.synopsis : story.quote}
                        backgroundColor={activeTheme.quotePanelBg}
                        moreTextBackgroundColor={activeTheme.synopsisPanelBg}
                        textColor={showSynopsis ? activeTheme.synopsisTextColor : activeTheme.quoteTextColor}
                        borderColor={showSynopsis ? activeTheme.synopsisBorderColor : activeTheme.quoteBorderColor}
                    />
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    image: {
        height: 300,
        width: 250,
    },
    text: {
        width: '90%',
    },
    space: {
        height: 20,
    },
    button: {
        marginBottom: 16,
    },
});