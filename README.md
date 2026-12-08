# Imprimeria 3D · Ferramentas

**Ferramentas gratuitas e de código aberto para quem imprime em 3D.** Sem cadastro, sem limite
de uso. Tudo roda no navegador: seus arquivos não saem do seu computador.

**Use em: https://ferramentas.imprimeria3d.com.br**

| Ferramenta | O que faz |
|---|---|
| [Calculadora de custo e preço](site/calculadora/) | Lê peso e tempo do G-code fatiado (Anycubic, Orca, Bambu, Prusa) e calcula custo e preço mínimo na venda direta, no Mercado Livre (Clássico e Premium) e na Shopee. Simulador "e se eu cobrar…", backup e exportação para planilha. |
| [Conversor 3MF para o ACE](https://conversor.imprimeria3d.com.br) | Projeto à parte: [conversor-3mf](https://github.com/JohnnyTrindade/conversor-3mf). |
| Placa com QR Code | Em breve. |

> As taxas do Mercado Livre e da Shopee mudam com frequência. A data da última conferência
> aparece na aba **Taxas** da calculadora, onde você também pode editá-las. Encontrou uma taxa
> desatualizada? [Abra uma issue](https://github.com/JohnnyTrindade/ferramentas-3d/issues).

## Desenvolvimento

Cada ferramenta é uma página HTML independente em `site/`, sem build e sem dependências.
O núcleo de cálculo da calculadora fica num `<script id="calc">` que os testes carregam no Node:

```bash
node --test testes/*.test.mjs
```

O workflow `pagina.yml` roda os testes e publica `site/` no GitHub Pages a cada envio na `main`.

## Licença

O código é MIT. Projeto independente, sem ligação com fabricantes de impressoras ou marketplaces.

O nome **Imprimeria 3D** e a logo (`site/marca/`, `site/favicon.ico` e `site/apple-touch-icon.png`)
não fazem parte da licença MIT: são a marca do projeto. Se você reaproveitar o código, troque-os
pelos seus. A fonte Barlow segue a licença SIL OFL 1.1 (`site/fontes/OFL.txt`).
