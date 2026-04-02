# Onda Finance

## Como rodar o projeto

1. Certifique-se de ter o Node.js instalado em sua máquina.
2. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```
3. Navegue até o diretório do projeto:
   ```bash
   cd solucao-ondafinance
   ```
4. Instale as dependências:
   ```bash
   npm install
   ```
5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
6. Acesse o aplicativo no navegador em: `http://localhost:5173` (ou na porta indicada no terminal).

## Decisões técnicas adotadas

1. **Framework:** Utilizei React com TypeScript para garantir uma base sólida e tipada, facilitando a manutenção e escalabilidade do código.
2. **Gerenciamento de estado:** Optei pelo Zustand para um gerenciamento de estado leve e eficiente.
3. **Gerenciamento de estado do servidor:** Utilizei React Query para lidar com o estado do servidor e cache de dados, garantindo uma experiência de usuário mais fluida.
4. **Estilização:** Utilizei Tailwind CSS para estilização, combinado com CVA (Class Variance Authority) para criar componentes reutilizáveis e consistentes.
5. **Componentes de UI:** Integrei o shadcn/ui e Radix UI para criar componentes acessíveis e modernos.
6. **Validação de formulários:** Utilizei React Hook Form e Zod para validação eficiente e tipada de formulários.
7. **Testes:** Configurei o Vitest para garantir a qualidade do código, com pelo menos um fluxo testado.

## Melhorias futuras

1. **Autenticação:** Implementar autenticação baseada em tokens JWT para maior segurança.
2. **Criptografia:** Adicionar criptografia para proteger dados sensíveis, como senhas e informações de transações.
3. **Testes:** Expandir a cobertura de testes para incluir mais fluxos e cenários edge-case.
4. **Internacionalização:** Adicionar suporte a múltiplos idiomas para atender a uma base de usuários global.
5. **Aprimoramento de UI/UX:** Melhorar a experiência do usuário com animações e feedback visual mais detalhado.
6. **Integração com APIs externas:** Adicionar suporte para integração com serviços financeiros externos.

## Segurança

### Proteção contra engenharia reversa

1. **Ofuscação de código:** Utilizar ferramentas de ofuscação de código durante o processo de build para dificultar a leitura e compreensão do código-fonte.
2. **Divisão de código:** Implementar técnicas de code-splitting para minimizar a exposição de partes críticas do código.
3. **Verificação de integridade:** Adicionar verificações de integridade no código para detectar alterações não autorizadas.

### Proteção contra vazamento de dados

1. **Criptografia:** Garantir que todos os dados sensíveis sejam criptografados, tanto em trânsito (usando HTTPS) quanto em repouso (usando algoritmos como AES).
2. **Autenticação e autorização:** Implementar autenticação robusta (como OAuth2) e controle de acesso baseado em funções (RBAC).
3. **Monitoramento e auditoria:** Configurar logs e monitoramento para detectar acessos não autorizados ou atividades suspeitas.
4. **Políticas de segurança:** Implementar políticas de segurança rigorosas, como proteção contra ataques de força bruta e limitação de tentativas de login.

---

Este README fornece uma visão geral do projeto, decisões técnicas, melhorias futuras e considerações de segurança. Caso tenha dúvidas ou sugestões, sinta-se à vontade para entrar em contato.
