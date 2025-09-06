# 📧 Email Analyzer (AutoU Tech Test)

## 🚀 Introdução
O objetivo deste projeto é demonstrar minhas habilidades técnicas em um **teste técnico da empresa AutoU**.  
Trata-se de um sistema de **análise de produtividade de emails** utilizando um **agente de IA** baseado no modelo **Gemini LLM**.

---

## ⚙️ Configuração do Projeto
O repositório possui dois projetos principais:

- **Backend** → localizado em `./backend/model`  
  Desenvolvido em **Python** com o framework **FastAPI**  

- **Frontend** → localizado em `./app`  
  Desenvolvido em **Node.js** com o framework **Next.js**

### 🔑 Variáveis de Ambiente
Cada projeto contém um arquivo `.env.example`.  
É necessário copiar este arquivo e criar um `.env` correspondente em cada projeto.  

A variável essencial para o funcionamento é:  
- `GEMINI_API_KEY` → utilizada para comunicação com o modelo **Gemini LLM**

---

## 🐳 Como Rodar o Projeto Localmente

### ✅ Forma Recomendada (Docker Compose)
1. Instalar **Docker Engine**  
2. Instalar **Docker Compose CLI**  
3. Na raiz do projeto, executar:  
   ```bash
   docker compose -f docker-compose.dev.yml up -d --build
    ```


### ⚡ Forma Manual

#### Frontend

```bash
cd ./app
npm install
npm run dev
```

#### Backend

```bash
cd ./backend/model
pip install -r requirements.txt
python src/main.py
```

## 📌 Observação

Este projeto foi desenvolvido como parte de um **teste técnico** e tem como foco principal a **demonstração de competências técnicas** em **desenvolvimento fullstack** e **integração com modelos de linguagem (LLMs)**.
