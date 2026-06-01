#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
npm install
[ -f .env ] || cp .env.example .env
echo "Backend env file is ready. Please check MySQL config in .env before running."
npm run dev
