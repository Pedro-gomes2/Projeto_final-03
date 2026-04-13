💊 Farmácia Vital - Full Stack Project
A Farmácia Vital é uma aplicação web completa desenvolvida para facilitar a gestão de estoque e a visualização de produtos farmacêuticos. O projeto foca em uma experiência de usuário (UX) moderna, utilizando as últimas tendências de design e tecnologias de ponta.

🚀 Tecnologias Utilizadas
Frontend
React 18 com TypeScript

Tailwind CSS 4: Utilizado para estilização moderna com variáveis nativas e performance otimizada.

Lucide React: Biblioteca de ícones leves e elegantes.

Axios: Para consumo da API REST.

React Router Dom: Gestão de rotas e navegação SPA.

Backend
NestJS: Framework Node.js progressivo para construção de aplicações eficientes e escaláveis.

TypeORM: Mapeamento objeto-relacional para persistência de dados.

MySQL/PostgreSQL: Bancos de dados relacionais para gestão de produtos e categorias.

🛠️ Funcionalidades
Gestão de Categorias
Listagem: Visualização de todas as categorias cadastradas com contagem dinâmica de produtos.

CRUD Completo: Criação, edição e exclusão de categorias com validação de integridade.

Gestão de Produtos
Vitrine Dinâmica: Visualização de produtos na Home e na página de estoque.

Relacionamento: Vinculação obrigatória de produtos a categorias existentes.

Interface Intuitiva: Cards de produtos com preço formatado, imagens e etiquetas de categoria.

📁 Estrutura de Pastas (Frontend)
Plaintext
src/
├── assets/         # Imagens e recursos estáticos
├── components/     # Componentes reutilizáveis (NavBar, Footer, Cards)
├── models/         # Interfaces TypeScript (Produto, Categoria)
├── pages/          # Páginas principais (Home, Listagens)
├── services/       # Configuração do Axios e requisições à API
└── App.tsx         # Configuração de rotas
🔧 Como Executar o Projeto
Clone o repositório:

Bash
git clone https://github.com/seu-usuario/farmacia-vital.git
Instale as dependências:

Bash
npm install
Configure o serviço:
Certifique-se de que a baseURL no arquivo Service.ts está apontando para o seu backend no Render:
https://farmacia-nest.onrender.com/

Inicie a aplicação:

Bash
npm run dev
👤 Autor
Desenvolvido por João Pedro – Mechanical Engineer & Full Stack JavaScript Developer.
Localizado em Niterói, Rio de Janeiro. 🚀

Status do Projeto: Em desenvolvimento 🚧