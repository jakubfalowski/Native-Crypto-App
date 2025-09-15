import React from 'react';
import { Text } from 'react-native';

type Props = {
  symbol: string;
};

export const IconSymbol = ({ symbol }: Props) => {
  return <Text>{symbol}</Text>;
};