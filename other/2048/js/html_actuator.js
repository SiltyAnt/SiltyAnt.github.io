function HTMLActuator() {
    this.tileContainer = document.querySelector(".tile-container");
    this.scoreContainer = document.querySelector(".score-container");
    this.messageContainer = document.querySelector(".game-message");
    this.score = 0;
}

HTMLActuator.prototype.actuate = function(grid, metadata) {
    var self = this;
    window.requestAnimationFrame(function() {
        self.clearContainer(self.tileContainer);
        grid.eachCell(function(x, y, tile) {
            if (tile) {
                self.addTile(tile);
            }
        });
        self.updateScore(metadata.score);
        if (metadata.over) {
            self.message(false);
        } else if (metadata.won) {
            self.message(true);
        } else {
            self.messageContainer.className = "game-message";
        }
    });
};

HTMLActuator.prototype.clearContainer = function(container) {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
};

HTMLActuator.prototype.addTile = function(tile) {
    var wrapper = document.createElement("div");
    var inner = document.createElement("div");

    wrapper.className = "tile tile-position-" + tile.x + "-" + tile.y;
    inner.className = "tile-inner";
    inner.textContent = tile.value;
    wrapper.appendChild(inner);
    wrapper.className += " tile-" + tile.value;
    this.tileContainer.appendChild(wrapper);
};

HTMLActuator.prototype.updateScore = function(score) {
    if (score === this.score) {
        return;
    }
    this.score = score;
    this.scoreContainer.textContent = score;
};

HTMLActuator.prototype.message = function(won) {
    var type = won ? "game-won" : "game-over";
    var message = won ? "You win!" : "Game over!";
    this.messageContainer.className = "game-message " + type;
    this.messageContainer.querySelector("p").textContent = message;
};

HTMLActuator.prototype.restart = function() {
    this.messageContainer.className = "game-message";
};

HTMLActuator.prototype.showHint = function(move) {
    var feedback = document.getElementById("feedback-container");
    var names = ["Up", "Right", "Down", "Left"];
    feedback.textContent = move === null || move === undefined
        ? "No moves available"
        : "Try: " + names[move];
};

HTMLActuator.prototype.setRunButton = function(text) {
    document.getElementById("run-button").textContent = text;
};
