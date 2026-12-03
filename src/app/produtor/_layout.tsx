import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { House, Package } from 'lucide-react-native';

import { TabBar, TabButton } from '@/components/TabBar';

// Pedidos, Vendas e Perfil entram aqui junto com as próprias telas.
export default function ProdutorTabs() {
  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <TabBar>
          <TabTrigger name="index" href="/produtor" asChild>
            <TabButton icon={House} label="Início" />
          </TabTrigger>
          <TabTrigger name="produtos" href="/produtor/produtos" asChild>
            <TabButton icon={Package} label="Produtos" />
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}
