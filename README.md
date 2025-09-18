# Catálogo Interativo (GitHub Pages)

Este template cria um **catálogo digital** com imagens **auto-enquadradas**, busca e preços em **€ e R$** (cotação ajustável).

## Como usar

1. **Baixe o ZIP** e extraia.
2. Suba a pasta inteira para um repositório no seu GitHub.
3. No GitHub, vá em **Settings → Pages** e selecione **Deploy from a branch** (branch `main` e pasta `/root`).
4. Aguarde a publicação. O link do seu catálogo aparecerá em **Pages**.

## Editar produtos
- Abra `products.json` e **edite/adicione** itens no formato:
```json
{
  "name": "Nome do Produto",
  "brand": "Marca",
  "desc": "Descrição breve",
  "image": "images/foto1.jpg",
  "price_eur": 29.9
}
```
- Coloque suas imagens na pasta `images/` e atualize o caminho em `image`.

## Cotação €
- Na página, ajuste a **Cotação €→R$** para atualizar todos os preços em reais (o valor fica salvo no seu navegador).

## Dicas
- As imagens são **cortadas automaticamente** para quadrado (sem distorcer).
- Use nomes curtos para ficar elegante no celular.
- Para organizar por categorias, você pode duplicar repositórios (ex.: Skincare, Eletrônicos) ou adicionar um campo `category` no `products.json` e filtrar no `script.js`.

Boa montagem! ✨
