# 🌾 Classificador de Grãos — Soja e Milho

Aplicativo web para classificação de grãos conforme normas do MAPA.

## Como usar
1. Selecione a cultura (Soja ou Milho)
2. Informe o peso total da amostra em gramas
3. Preencha os pesos de cada fração em gramas
4. Clique em **Calcular Classificação**

## Fórmula
```
Porcentagem = (Peso da fração (g) × 100) ÷ Peso total da amostra (g)
```

## Normas
- **Soja**: Instrução Normativa MAPA nº 11/2007
- **Milho**: Instrução Normativa MAPA nº 60/2011

## Rodar localmente
```bash
npm install
npm start
```

## Publicar no Vercel
1. Suba este projeto no GitHub
2. Acesse vercel.com → "New Project"
3. Conecte o repositório → clique em **Deploy**
