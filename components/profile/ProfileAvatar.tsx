import { View, Image, StyleSheet } from 'react-native';
import { User } from 'lucide-react-native';
import { COLORS } from '@/constants/Colors';

type ProfileAvatarProps = {
  uri: string | null;
  size: number;
};

export default function ProfileAvatar({ uri, size }: ProfileAvatarProps) {
  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={[
            styles.image,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
          ]}
        />
      ) : (
        <User color={COLORS.textPrimary} size={size * 0.5} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    resizeMode: 'cover',
  },
});