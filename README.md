# 🧠 Brain Tumor Detection using CNN

<p align="center">
  Sistema de detecção de tumores cerebrais utilizando <strong>Deep Learning</strong>, <strong>PyTorch</strong>, <strong>Node.js</strong> e <strong>React</strong>.
</p>

---

# 📖 Sobre o Projeto

Este projeto foi desenvolvido para a disciplina de Inteligência Artificial com o objetivo de criar uma Rede Neural Convolucional (CNN) capaz de analisar imagens de ressonância magnética (MRI) cerebral e classificar possíveis tumores.

O sistema possui:

✅ Modelo CNN treinado em PyTorch  
✅ API de inferência em Node.js  
✅ Frontend React para upload das imagens  
✅ Integração completa entre IA + API + Interface  

---

# 🧠 Classes Identificadas

O modelo foi treinado para identificar:

- Glioma
- Meningioma
- Pituitary Tumor
- No Tumor

---

# 🛠️ Tecnologias Utilizadas

## Frontend
- React
- Vite
- TailwindCSS

## Backend
- Node.js
- Express
- Multer

## Inteligência Artificial
- Python
- PyTorch
- Torchvision

---

# 🚀 Como Executar o Projeto

## 1️⃣ Clonar o Repositório

```bash
git clone https://github.com/yRenata/cnn-brain-tumor-api
```

Entrar na pasta do projeto:

```bash
cd cnn-api-aulas
```

---

## 2️⃣ Configurar o Backend

Entrar na pasta backend:

```bash
cd backend
```

Instalar dependências Node.js:

```bash
npm install
```

Instalar dependências Python:

```bash
pip install -r requirements.txt
```

Instalar CORS:

```bash
npm install cors
```

Iniciar a API:

```bash
node server.js
```

A API ficará disponível em:

```txt
http://localhost:3000
```

Endpoint:

```txt
POST http://localhost:3000/infer
```

---

## 3️⃣ Configurar o Frontend

Abrir outro terminal e entrar na pasta frontend:

```bash
cd frontend
```

Instalar dependências:

```bash
npm install
```

Executar aplicação:

```bash
npm run dev
```

Abrir no navegador:

```txt
http://localhost:5173
```

---

# 🧪 Como Utilizar

1. Abrir o frontend no navegador.
2. Selecionar uma imagem MRI cerebral.
3. Clicar em:

```txt
Analisar MRI
```

4. O sistema enviará a imagem para a API.
5. A CNN realizará a inferência.
6. O resultado será exibido na interface.
