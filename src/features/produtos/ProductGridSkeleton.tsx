import { View } from 'react-native';

import { ProductGrid } from '@/components/ProductGrid';
import { Skeleton } from '@/components/Skeleton';
import { radius } from '@/theme';

export function ProductGridSkeleton() {
  return (
    <ProductGrid>
      {[0, 1, 2, 3].map((index) => (
        <View key={index} style={{ gap: 10 }}>
          <Skeleton height={130} radius={radius.card} />
          <Skeleton width="70%" height={18} />
          <Skeleton width="40%" height={18} />
        </View>
      ))}
    </ProductGrid>
  );
}
