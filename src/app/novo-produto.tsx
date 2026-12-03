import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { ApiError } from '@/api/client';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { ErrorState } from '@/components/ErrorState';
import { Field } from '@/components/Field';
import { GroupCard } from '@/components/GroupCard';
import { IconButton } from '@/components/IconButton';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { useCategorias, useCriarProduto, useTiposDeProducao } from '@/features/produtos/api';
import { colors } from '@/theme';

function parsePreco(value: string) {
  const normalized = value.includes(',') ? value.replace(/\./g, '').replace(',', '.') : value;
  return Number(normalized);
}

// Regras do ProdutoController::store.
const schema = z.object({
  nome: z.string().trim().min(1, 'Informe o nome do produto').max(255),
  // A validação aceita descrição vazia, mas a coluna no banco é NOT NULL e o insert falha sem ela.
  descricao: z.string().trim().min(1, 'Escreva uma descrição curta'),
  preco: z
    .string()
    .trim()
    .min(1, 'Informe o preço')
    .transform(parsePreco)
    .pipe(
      z.number({ error: 'Use só números, ex.: 12,50' }).min(0, 'O preço não pode ser negativo'),
    ),
  categoria_id: z.number({ error: 'Escolha uma categoria' }),
  tipo_de_producao_id: z.number({ error: 'Escolha o tipo de produção' }),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

function submitErrorMessage(error: Error) {
  if (error instanceof ApiError && error.status === 403) {
    return 'Sua conta não tem permissão para cadastrar produtos.';
  }
  return 'Não conseguimos publicar agora. Tente de novo.';
}

export default function NovoProduto() {
  const router = useRouter();
  const categorias = useCategorias();
  const tipos = useTiposDeProducao();
  const criar = useCriarProduto();

  const { control, handleSubmit, formState } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { nome: '', descricao: '', preco: '' },
  });
  const { errors } = formState;

  const submit = handleSubmit((values) => criar.mutate(values, { onSuccess: () => router.back() }));

  const listsFailed = categorias.isError || tipos.isError;

  return (
    <Screen footer={<Button label="Publicar produto" onPress={submit} loading={criar.isPending} />}>
      <View style={styles.header}>
        <IconButton icon={X} accessibilityLabel="Fechar" onPress={() => router.back()} />
        <Text variant="bodyStrong" style={styles.headerTitle} accessibilityRole="header">
          Novo produto
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.form}>
        <GroupCard>
          <Controller
            control={control}
            name="nome"
            render={({ field }) => (
              <Field
                label="Nome"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.nome?.message}
                maxLength={255}
              />
            )}
          />
          <Controller
            control={control}
            name="descricao"
            render={({ field }) => (
              <Field
                label="Descrição"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.descricao?.message}
                multiline
              />
            )}
          />
        </GroupCard>

        <GroupCard>
          <Controller
            control={control}
            name="preco"
            render={({ field }) => (
              <Field
                label="Preço (R$)"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={errors.preco?.message}
                keyboardType="decimal-pad"
                placeholder="0,00"
              />
            )}
          />
        </GroupCard>

        {listsFailed ? (
          <ErrorState
            message="Não conseguimos carregar as categorias."
            onRetry={() => Promise.all([categorias.refetch(), tipos.refetch()])}
          />
        ) : (
          <>
            <Controller
              control={control}
              name="categoria_id"
              render={({ field }) => (
                <ChoiceGroup
                  title="Categoria"
                  options={categorias.data}
                  emptyMessage="Nenhuma categoria cadastrada ainda."
                  selected={field.value}
                  onChange={field.onChange}
                  error={errors.categoria_id?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="tipo_de_producao_id"
              render={({ field }) => (
                <ChoiceGroup
                  title="Tipo de produção"
                  options={tipos.data}
                  emptyMessage="Nenhum tipo de produção cadastrado ainda."
                  selected={field.value}
                  onChange={field.onChange}
                  error={errors.tipo_de_producao_id?.message}
                />
              )}
            />
          </>
        )}

        {criar.error && (
          <Text variant="secondary" style={styles.error} accessibilityLiveRegion="polite">
            {submitErrorMessage(criar.error)}
          </Text>
        )}
      </View>
    </Screen>
  );
}

type ChoiceGroupProps = {
  title: string;
  options: { id: number; nome: string }[] | undefined;
  emptyMessage: string;
  selected: number | undefined;
  onChange: (id: number) => void;
  error?: string;
};

function ChoiceGroup({
  title,
  options,
  emptyMessage,
  selected,
  onChange,
  error,
}: ChoiceGroupProps) {
  return (
    <View style={styles.choices}>
      <Text variant="label">{title}</Text>
      {!options ? (
        <Skeleton height={44} />
      ) : options.length === 0 ? (
        <Text variant="secondary">{emptyMessage}</Text>
      ) : (
        <View style={styles.chips}>
          {options.map((option) => (
            <Chip
              key={option.id}
              label={option.nome}
              selected={selected === option.id}
              onPress={() => onChange(option.id)}
            />
          ))}
        </View>
      )}
      {error && (
        <Text variant="caption" style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18 },
  headerSpacer: { width: 52 },
  form: { gap: 16, marginTop: 24 },
  choices: { gap: 10, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  error: { color: colors.clay },
});
