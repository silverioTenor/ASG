# Projeto Final Senac
Turma 2018.2

Aplicação ASG desenvolvida com Ionic e Angular, com autenticação e dados integrados ao Firebase.

## Requisitos

- Node.js `24.15` ou superior
- npm `11` ou superior

## Instalação e execução

1. Instale as dependências:

   ```sh
   npm install
   ```

2. Crie o arquivo local de configuração e preencha com os dados do app web no Firebase Console → Project settings:

   ```sh
   cp .env.example .env.local
   ```

   Configure `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID` e `FIREBASE_APP_ID`.

3. Inicie a aplicação:

   ```sh
   npm start
   ```

## Testes e build

Execute os testes unitários em modo headless:

```sh
npm test -- --watch=false --browsers=ChromeHeadless
```

Gere o build web:

```sh
npm run build
```

Os comandos de início e build geram a configuração Firebase local automaticamente. Em CI, forneça as mesmas variáveis ao processo de build.

## Configuração e segurança do Firebase

`.env.local`, `.env` e o arquivo gerado `src/environments/firebase-config.generated.ts` são ignorados pelo Git. Não adicione credenciais de servidor, arquivos de service account ou chaves privadas ao app web.

**Importante:** os valores Firebase de cliente, incluindo `apiKey`, não são segredos e serão incorporados ao JavaScript entregue ao navegador. A configuração local evita versioná-los, mas não os oculta dos usuários. A proteção dos dados depende de regras do Firestore/Storage, restrições da API key e, quando apropriado, Firebase App Check. Revise as regras no Firebase Console antes de publicar; elas não estão neste repositório.
