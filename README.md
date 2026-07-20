# Maurício de Campos — Portfólio

Portfólio pessoal em HTML, CSS e JavaScript puro (sem frameworks/build step),
com identidade visual "build log" — inspirada em terminal e git log — paleta
neutra (stone/graphite) com um único acento violeta.

## Estrutura

```
portifolio/
├── index.html
├── styles/
│   └── style.css
├── scripts/
│   └── script.js
├── curriculo.pdf        ← adicione aqui o seu currículo em PDF
└── README.md
```

## Como rodar

Basta abrir `index.html` no navegador, ou rodar um servidor local:

```bash
python -m http.server 8000
# acesse http://localhost:8000
```

## Antes de publicar

1. **Currículo:** coloque seu arquivo `curriculo.pdf` na raiz do projeto
   (os botões "Currículo" já apontam para `curriculo.pdf`).
2. **Formulário de contato:** usa [FormSubmit](https://formsubmit.co) com o
   e-mail `mauriciodecamposhihi@gmail.com`. No primeiro envio, o FormSubmit
   pede uma confirmação por e-mail — confirme antes de divulgar o site.
3. **Links dos projetos:** revise os links em "Outros Projetos" (alguns
   apontam para sites/repositórios de terceiros ou demos que podem mudar).

## Funcionalidades

- Tema claro/escuro com persistência em `localStorage`
- Terminal animado no herói (efeito de digitação)
- Parallax sutil no grid de fundo (mouse + scroll)
- Scroll reveal via `IntersectionObserver`
- Contadores animados (easing `easeOutCubic`)
- Barra de progresso de leitura no topo
- Menu mobile com hambúrguer animado
- Totalmente responsivo (desktop → mobile)
- Respeita `prefers-reduced-motion`

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "portfolio v2"
git branch -M main
git remote add origin https://github.com/MauricioDev3216/SEU-REPOSITORIO.git
git push -u origin main
```

Depois, em **Settings → Pages**, selecione a branch `main` e a pasta raiz.
