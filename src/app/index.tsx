import { useStyles } from "@/hooks/useStyles";
import * as ImagePicker from "expo-image-picker";
import { useVideoPlayer, VideoView } from "expo-video";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const defaultSource = "https://getsamplefiles.com/download/mp4/sample-1.mp4";

export default function VideoScreen()
{
	const styles = useStyles();

	const [videoSource, setVideoSource] = useState<string>(defaultSource);

	const player = useVideoPlayer(videoSource, player =>
	{
		player.loop = true;
		player.play();
	});

	const loadLocalVideo = async () =>
	{
		const {granted} = await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (!granted)
		{
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync(
		{
			mediaTypes: ["videos"],
		});

		if (!result.canceled)
		{
			setVideoSource(result.assets[0].uri);
		}
	};

	const resetVieo = async () =>
	{
		setVideoSource(defaultSource);
	}

	return (
		<SafeAreaView style={styles.container} edges={["left", "bottom", "right"]}>
			<VideoView
				style={styles.video}
				player={player}
				fullscreenOptions={{enable: true}}
				buttonOptions={{showNext: false, showPrevious: false}}
			/>
			<View style={styles.buttons}>
				<TouchableOpacity style={styles.button} onPress={loadLocalVideo}>
					<Text style={styles.buttonText}>Load local video</Text>
				</TouchableOpacity>
				<TouchableOpacity style={styles.button} onPress={resetVieo}>
					<Text style={styles.buttonText}>Reset to default</Text>
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
}
