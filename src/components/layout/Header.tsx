// // FILE: src/components/layout/Header.tsx
// import React from 'react';
// import { View, Text, Pressable } from 'react-native';
// import { ChevronLeft, Bell } from 'lucide-react-native';
// import { useRouter } from 'expo-router';
// import { colors } from '@/theme';

// interface Props {
//   title?: string;
//   showBack?: boolean;
//   onBack?: () => void;
//   right?: React.ReactNode;
//   showBell?: boolean;
//   large?: boolean;
// }

// export function Header({ title, showBack, onBack, right, showBell, large }: Props) {
//   const router = useRouter();
//   const handleBack = onBack ?? (() => router.back());

//   return (
//     <View className="flex-row items-center justify-between py-4">
//       <View className="flex-row items-center flex-1">
//         {showBack ? (
//           <Pressable onPress={handleBack} hitSlop={12} className="mr-3">
//             <ChevronLeft size={24} color={colors.text.primary} />
//           </Pressable>
//         ) : null}
//         {title ? (
//           <Text className={`text-text-primary ${large ? 'text-2xl font-bold' : 'text-lg font-semibold'}`}>
//             {title}
//           </Text>
//         ) : null}
//       </View>
//       <View className="flex-row items-center">
//         {right}
//         {showBell ? (
//           <Pressable onPress={() => router.push('/notifications')} hitSlop={12} className="ml-3">
//             <Bell size={22} color={colors.text.primary} />
//           </Pressable>
//         ) : null}
//       </View>
//     </View>
//   );
// }
// FILE: src/components/layout/Header.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ChevronLeft, Bell } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/theme';

interface Props {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  right?: React.ReactNode;
  showBell?: boolean;
  large?: boolean;
  fallbackRoute?: string;
}

export function Header({
  title,
  showBack,
  onBack,
  right,
  showBell,
  large,
  fallbackRoute = '/(tabs)',
}: Props) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    // Safe back: only pop if there is history; otherwise go to a known route.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallbackRoute as never);
    }
  };

  return (
    <View className="flex-row items-center justify-between py-4">
      <View className="flex-row items-center flex-1">
        {showBack ? (
          <Pressable onPress={handleBack} hitSlop={12} className="mr-3">
            <ChevronLeft size={24} color={colors.text.primary} />
          </Pressable>
        ) : null}
        {title ? (
          <Text
            className={`text-text-primary ${
              large ? 'text-2xl font-bold' : 'text-lg font-semibold'
            }`}
          >
            {title}
          </Text>
        ) : null}
      </View>
      <View className="flex-row items-center">
        {right}
        {showBell ? (
          <Pressable
            onPress={() => router.push('/notifications')}
            hitSlop={12}
            className="ml-3"
          >
            <Bell size={22} color={colors.text.primary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}