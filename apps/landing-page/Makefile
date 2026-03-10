# App: Landing Page
# File: Makefile
# Version: 0.1.1
# Turns: 12, 13
# Author: AI Coding Agent (GPT-5)
# Date: 2026-03-10T07:49:43Z
# Description: Defines local development, build, lint, and typecheck commands for the landing-page app with a default port.

NODE_BIN ?= /Users/bobware/.nvm/versions/node/v24.3.0/bin
PNPM ?= $(NODE_BIN)/pnpm
PORT ?= 3005

.PHONY: install dev build start typecheck lint

install:
	PATH="$(NODE_BIN):$$PATH" $(PNPM) install

dev:
	PATH="$(NODE_BIN):$$PATH" PORT=$(PORT) $(PNPM) exec next dev --port $(PORT)

build:
	PATH="$(NODE_BIN):$$PATH" $(PNPM) build

start: build
	PATH="$(NODE_BIN):$$PATH" PORT=$(PORT) $(PNPM) exec next start --port $(PORT)

typecheck:
	PATH="$(NODE_BIN):$$PATH" $(PNPM) run typecheck

lint:
	PATH="$(NODE_BIN):$$PATH" $(PNPM) run lint
