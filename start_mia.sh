#!/bin/bash

cd /home/lee1967/dev/MIA_PROJECT/backend
unset DATA_DIR

export FRONTEND_BUILD_DIR=/home/lee1967/dev/MIA_PROJECT/build

set -a
source .env
set +a

source ../venv/bin/activate

uvicorn open_webui.main:app --host 0.0.0.0 --port 8080
