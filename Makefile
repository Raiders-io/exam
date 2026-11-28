# Variables
COMPOSE_FILE = ./docker-compose.yml
PROJECT := exam
COMPOSE := docker compose -f $(COMPOSE_FILE) -p $(PROJECT)
BUILT_IMAGES := exam_api:local

MAKE = make -j

# Rules
all:
	@docker network create public-network || true
	@./start.sh -i

status:
	@docker images $(BUILT_IMAGES)
	@echo ""
	@docker ps -a --filter label=com.docker.compose.project=$(PROJECT)

stop:
	@$(COMPOSE) stop

down:
	@$(COMPOSE) down

down-v:
	@$(COMPOSE) down -v

clean:
	@$(COMPOSE) rm -f
	@docker image rm -f $(BUILT_IMAGES) 2>/dev/null || true

clean-all: clean

clean-all-volumes:
	@docker volume ls -q --filter label=com.docker.compose.project=$(PROJECT) | xargs -r docker volume rm || true

reset:
	@$(MAKE) stop || true
	@$(MAKE) down || true
	@$(MAKE) clean-all || true
	@$(MAKE) clean-all-volumes || true

fclean:
	@$(MAKE) down-v
	@$(MAKE) clean-all
	@$(MAKE) clean-all-volumes

re:
	@$(MAKE) fclean
	@$(MAKE) all

.PHONY : all status stop down down-v clean clean-all clean-all-volumes reset fclean re
