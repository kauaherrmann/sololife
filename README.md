# SoloLife Mobile (Frontend MVP)

Base inicial do aplicativo mobile em React Native + Expo + TypeScript.

## Stack

- Expo SDK 56
- React Native
- TypeScript
- React Navigation (Bottom Tabs)
- React Navigation (Native Stack)
- React Query (@tanstack/react-query)
- Axios
- Expo Secure Store

## Estrutura inicial

- src/features: modulos por dominio (auth, missions, progression, achievements, profile)
- src/components: componentes reutilizaveis compartilhados
- src/config: configuracoes e variaveis de ambiente
- src/navigation: navegacao principal
- src/services: cliente API compartilhado
- src/theme: tokens visuais e tema
- src/types: tipos de dominio compartilhados

### Padrao de componentes

- Componentes reutilizaveis ficam dentro de `src/components`
- Exportacoes centralizadas em `src/components/index.ts`
- Telas importam componentes somente por `@/components`

### Padrao de features

- Cada feature contem `screens`, `services` e `index.ts`
- Navegacao importa telas por `@/features`
- APIs de dominio ficam dentro da propria feature

### Padrao de dados

- Camada `services`: chamadas HTTP puras
- Camada `repositories`: regras de acesso e composicao de dados
- Camada `hooks`: queries e mutations com React Query

### Autenticacao JWT

- Fluxo completo: login, cadastro, refresh token e logout
- Sessao persistida com Secure Store (fallback AsyncStorage)
- Interceptor Axios para renovar token automaticamente em 401
- Navegacao protegida por estado de autenticacao (`RootNavigator`)

## Telas criadas

- Home
- Missoes
- Evolucao
- Conquistas
- Perfil

## Ambiente

1. Copie `.env.example` para `.env`
2. Ajuste a URL da API:

`EXPO_PUBLIC_API_URL=http://localhost:5182/api`

## Comandos

- `npm start`
- `npm run android`
- `npm run ios`
- `npm run web`

## Proximos passos recomendados

- Criar fluxo de autenticacao (login, cadastro, refresh token)
- Integrar endpoints reais de missoes, progresso e perfil
- Adicionar gerenciamento de estado (React Query)
- Criar sistema de design (tipografia, botoes, cards, badges)
- Preparar camadas de repositorio/use-cases para regras de negocio
