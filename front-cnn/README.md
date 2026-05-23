# 🖥️ Monte o PC com IA

Projeto desenvolvido para a disciplina de Inteligência Artificial utilizando Redes Neurais Convolucionais (CNN) para reconhecimento de componentes de hardware por meio de imagens.

## 📌 Objetivo

O objetivo do projeto é demonstrar a aplicação prática de uma CNN treinada para identificar componentes de computadores a partir de fotografias.

Ao invés de apenas exibir o resultado da classificação, a rede neural foi integrada a um jogo educativo, tornando a experiência mais interativa e facilitando a compreensão do funcionamento dos componentes de hardware.

---

# 🎮 Como funciona o jogo

O jogador deve completar um computador identificando corretamente seus componentes.

Cada espaço da tela representa uma peça específica:

- GPU (Placa de Vídeo)
- MEMORY (Memória RAM)
- SSD
- FONTE
- MOTHERBOARD (Placa-Mãe)
- WATERCOOLER

## Regras

1. O usuário seleciona um dos componentes exibidos na tela.
2. O sistema solicita uma imagem correspondente ao componente escolhido.
3. A imagem é enviada para a API de Inteligência Artificial.
4. A CNN analisa a foto e identifica a peça.
5. O resultado é comparado com o componente esperado.

### Se estiver correto:

- O espaço fica verde.
- O usuário recebe pontos.
- O progresso da montagem aumenta.

### Se estiver incorreto:

- O espaço fica vermelho.
- O sistema informa qual componente foi detectado.
- O usuário perde pontos.

O objetivo é completar todos os componentes corretamente e montar o computador virtual.

---

# 🧠 Inteligência Artificial Utilizada

O sistema utiliza uma Rede Neural Convolucional (CNN) treinada em Python utilizando PyTorch.

A CNN foi treinada para identificar os seguintes componentes:

- Fonte
- GPU
- Memory (RAM)
- Motherboard
- SSD
- Watercooler

Durante a execução, a API recebe uma imagem, realiza o pré-processamento necessário e retorna:

- Classe identificada
- Índice da classe
- Nível de confiança da predição
- Top 3 previsões da rede neural

---

# 🏗️ Arquitetura do Projeto

Frontend:

- HTML
- CSS
- JavaScript

Backend:

- Node.js
- Express
- Multer

Inteligência Artificial:

- Python
- PyTorch
- CNN

Fluxo do sistema:

Imagem → API Node.js → CNN (PyTorch) → Resultado → Jogo

---

# ▶️ Como executar

## 1. Iniciar a API

Abra um terminal dentro da pasta da API: 

```bash
cd cnn-api-aulas
```

Execute:

```bash
npm start
```

A API será iniciada em:

```text
http://localhost:3000
```

Você deverá visualizar algo semelhante a:

```text
API iniciada com modelo carregado.
Servidor rodando em: http://localhost:3000
Endpoint de inferência: POST http://localhost:3000/infer
```

---

## 2. Iniciar o Frontend

Abra outro terminal dentro da pasta:

```bash
cd front-cnn
```

Execute:

```bash
python3 -m http.server 5500
```

Servidor frontend:

```text
http://localhost:5500
```

Abra o navegador e acesse:

```text
http://localhost:5500
```

---

# 📷 Utilização

1. Selecione um componente na tela.
2. Escolha uma imagem correspondente.
3. Clique em "Validar Componente".
4. Aguarde a análise da CNN.
5. Verifique se o componente foi identificado corretamente.
6. Complete todos os componentes para finalizar o jogo.

---

# 📊 Exemplo de Resposta da CNN

```json
{
  "ok": true,
  "predictedClass": "gpu",
  "confidence": 0.96,
  "topPredictions": [
    {
      "class": "gpu",
      "confidence": 0.96
    },
    {
      "class": "ssd",
      "confidence": 0.03
    },
    {
      "class": "memory",
      "confidence": 0.01
    }
  ]
}
```

---

# 👨‍💻 Desenvolvedores

Anthony Castro e Christiano Ferraz, 5º Semestre ADS UNISENAC.

Projeto acadêmico básico para demonstração de reconhecimento de componentes de hardware utilizando Redes Neurais Convolucionais (CNN).