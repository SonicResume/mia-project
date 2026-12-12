# MIA_PROJECT

## Overview

MIA_PROJECT is an AI-powered legal document organization assistant built on top of Open WebUI. It provides a private interface for interacting with AI models while maintaining a focused role as a professional document organization assistant.

MIA is designed to help users:

* Organize legal documents and information
* Extract and structure document details
* Identify legal references such as rules, sections, and citations
* Summarize and categorize documents
* Assist with document workflows

MIA is **not a lawyer, legal representative, or legal advisor**. It does not provide legal conclusions, predict legal outcomes, recommend legal strategies, or replace qualified legal professionals.

---

# Services Provided

## 1. AI Chat Interface

The main service is an Open WebUI-based chat interface that provides:

* AI conversations
* Model selection
* Document interaction
* Knowledge management
* User workspaces
* Custom AI assistants

The web interface is served through:

```
https://chat.justiceoncall.ca
```

---

## 2. Legal Document Organization Assistant

MIA's intended role:

* Organize documents
* Extract information from supplied documents
* Identify legal references
* Create structured summaries
* Help prepare document indexes

Example tasks:

* "List all case numbers in this document"
* "Identify referenced rules"
* "Create a timeline of events"
* "Organize these documents by category"

MIA should avoid:

* Giving legal advice
* Predicting court results
* Making legal conclusions
* Acting as a lawyer

---

## 3. AI Model Backend

The system uses Ollama as the local AI model provider.

Current models may include:

* Qwen models
* Llama models
* Gemma models
* Mistral models
* Custom assistant models

Models are managed with:

```bash
ollama list
```

Remove a model:

```bash
ollama rm MODEL_NAME
```

---

# System Architecture

```
User Browser
      |
      |
Cloudflare Tunnel
      |
      |
Open WebUI (Uvicorn)
      |
      |
Ollama AI Engine
      |
      |
Local AI Models
```

---

# Project Structure

```
MIA_PROJECT/

├── backend/
│   ├── open_webui/
│   ├── data/
│   │   └── webui.db
│   └── server configuration
│
├── src/
│   ├── Svelte frontend
│   ├── app.html
│   └── components
│
├── static/
│   ├── favicon.png
│   ├── logo.png
│   └── splash images
│
└── build/
    └── generated frontend
```

---

# Requirements

## Software

Required:

* Python 3.x
* Node.js / npm
* Ollama
* Cloudflare Tunnel
* Virtual environment

---

# Starting the Application

## 1. Start Ollama

Check:

```bash
ollama list
```

Start Ollama service if required:

```bash
sudo systemctl start ollama
```

---

## 2. Start Open WebUI Backend

Activate environment:

```bash
cd /home/lee1967/dev/MIA_PROJECT

source venv/bin/activate
```

Start server:

```bash
cd backend

/home/lee1967/dev/MIA_PROJECT/venv/bin/uvicorn open_webui.main:app \
--host 0.0.0.0 \
--port 8080
```

Verify:

```bash
curl -I http://127.0.0.1:8080/
```

Expected:

```
HTTP/1.1 200 OK
```

---

## 3. Start Cloudflare Tunnel

The project uses a systemd service.

Start:

```bash
sudo systemctl restart cloudflared
```

Check:

```bash
sudo systemctl status cloudflared
```

View logs:

```bash
sudo journalctl -u cloudflared -f
```

The tunnel routes:

```
chat.justiceoncall.ca
        |
        |
localhost:8080
```

---

# Frontend Build

After changing frontend files:

Install dependencies:

```bash
npm install
```

Build:

```bash
npm run build
```

The build output is generated into:

```
build/
```

---

# Static Files

Important files:

```
/favicon.png
/logo.png
/splash.png
/splash-dark.png
```

Test:

```bash
curl -I http://127.0.0.1:8080/favicon.png
```

Expected:

```
HTTP/1.1 200 OK
content-type: image/png
```

---

# Database

Open WebUI database:

```
backend/data/webui.db
```

Backup:

```bash
cp backend/data/webui.db backend/data/webui.backup.db
```

SQLite access:

```bash
sqlite3 backend/data/webui.db
```

---

# Removing Custom Models

Custom Open WebUI models are stored in:

```
webui.db
```

Example:

Find:

```sql
SELECT id,name FROM model;
```

Remove:

```sql
DELETE FROM model WHERE name='MODEL_NAME';
```

Restart Open WebUI afterward.

---

# Troubleshooting

## Port 8080 already in use

Check:

```bash
sudo lsof -i :8080
```

Stop process:

```bash
sudo kill PID
```

---

## Cloudflare Error 1033

Meaning:

Cloudflare cannot find an active tunnel connector.

Check:

```bash
sudo systemctl status cloudflared
```

Restart:

```bash
sudo systemctl restart cloudflared
```

---

## Logo/Favicon Not Loading

Check:

```bash
curl -I http://127.0.0.1:8080/favicon.png
```

Frontend references should use:

```
/favicon.png
/logo.png
```

not:

```
/static/favicon.png
```

---

# Maintenance Commands

Check services:

```bash
sudo systemctl status cloudflared
```

Check Open WebUI:

```bash
sudo lsof -i :8080
```

Check AI models:

```bash
ollama list
```

---

# Security Notes

* Keep API keys private
* Restrict access to administrative functions
* Maintain database backups
* Keep AI responses reviewed for accuracy
* Do not use MIA as a substitute for licensed legal advice

---

# Project Goal

MIA provides a private AI workspace focused on organizing legal information and documents while keeping a clear boundary between document assistance and professional legal services.
