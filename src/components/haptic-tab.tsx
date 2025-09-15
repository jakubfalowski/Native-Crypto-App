import React from 'react';
import { Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';

type Props = {
  title: string;
  onPress: () => void;
};

export const HapticTab = ({ title, onPress }: Props) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <Pressable onPress={handlePress} style={{ padding: 10 }}>
      <Text>{title}</Text>
    </Pressable>
  );
};