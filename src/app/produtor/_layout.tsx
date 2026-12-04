import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { ChartNoAxesColumn, House, NotepadText, Package, User } from 'lucide-react-native';

import { TabBar, TabButton } from '@/components/TabBar';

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
          <TabTrigger name="pedidos" href="/produtor/pedidos" asChild>
            <TabButton icon={NotepadText} label="Pedidos" />
          </TabTrigger>
          <TabTrigger name="vendas" href="/produtor/vendas" asChild>
            <TabButton icon={ChartNoAxesColumn} label="Vendas" />
          </TabTrigger>
          <TabTrigger name="perfil" href="/produtor/perfil" asChild>
            <TabButton icon={User} label="Perfil" />
          </TabTrigger>
        </TabBar>
      </TabList>
    </Tabs>
  );
}
