#!/bin/bash

cd /home/studi/MIA_PROJECT/backend

set -a
source ../.env
set +a

source venv/bin/activate

uvicorn open_webui.main:app --host 0.0.0.0 --port 8080
