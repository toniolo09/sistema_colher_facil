import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Heart, House, Search, User } from 'lucide-react-native';

import { TabBar, TabButton } from '@/components/TabBar';

export default function ConsumidorTabs() {
  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <TabBar>
          <TabTrigger name="index" href="/consumidor" asChild>
            <TabButton icon={House} label="Início" />
          </TabTrigger>
          <TabTrigger name="buscar" href="/consumidor/buscar" asChild>
            <TabButton icon={Search} label="Buscar" />
          </TabTrigger>
          <TabTrigger name="interesses" href="/consumidor/interesses" asChild>
            <TabButton icon={Heart} label="Interesses" />
          </TabTrigger>
          <TabTrigger name="perfil" href="/consumidor/perfil" asChild>
            <TabButton icon={User} label="Perfil" />
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}
