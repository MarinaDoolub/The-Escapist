// Shared game size, movement, scoring, and selected-level settings.
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const GRAVITY = 1500;
const MOVE_SPEED = 260;
const JUMP_SPEED = 600;
const STAR_SCORE = 10;
const WIN_SCORE = 50;
let selectedLevelData = null;

// Layout and objects for each playable level that is the doors, traps, enemies, platforms and stars.
const LEVELS = [
  {
    // Level 1 layout.
    background:'../assets/level1-scene1.png',
    platforms: [
      { x: 0, y: 540, width: 550, height: 60, color: '#364854' },
      { x: 650, y: 540, width: 150, height: 60, color: '#364854' },
      { x: 190, y: 440, width: 100, height: 20, color: '#00a896' },
      { x: 350, y: 350, width: 110, height: 20, color: '#f0a202' },
      { x: 555, y: 430, width: 110, height: 20, color: '#8a1e71' }
    ],
    stars: [
      { x: 120, y: 480, size: 22 },
      { x: 350, y: 305, size: 22 },
      { x: 510, y: 490, size: 22 },
      { x: 600, y: 400, size: 22 }
    ],
    traps: [
      { x: 550, y: 540, width: 100, height: 60, color: '#364854' }
    ],
    door: { x: 710, y: 480, width: 36, height: 60 }
  },
  {
    // Level 2 layout.
    background:'../assets/level2-scene1.png',
    platforms: [
      { x: 0, y: 540, width: 300, height: 60, color: '#52616b' },
      { x: 390, y: 540, width: 160, height: 60, color: '#52616b' },
      { x: 650, y: 540, width: 150, height: 60, color: '#52616b' },
      { x: 150, y: 465, width: 130, height: 20, color: '#2a9d8f' },
      { x: 330, y: 390, width: 130, height: 20, color: '#e9c46a' },
      { x: 510, y: 315, width: 40, height: 20, color: '#f4a261' },
      { x: 625, y: 315, width: 25, height: 20, color: '#f4a261' },
      { x: 675, y: 420, width: 125, height: 20, color: '#e76f51' }
    ],
    stars: [
      { x: 185, y: 350, size: 22 },
      { x: 155, y: 500, size: 22 },
      { x: 400, y: 500, size: 22 },
      { x: 502, y: 275, size: 22 },
      { x: 650, y: 500, size: 22 }
    ],
    traps: [
      { x: 550, y: 315, width: 100, height: 20, color: '#f4a261' },
      { x: 550, y: 540, width: 100, height: 60, color: '#52616b' },
      { x: 300, y: 540, width: 90, height: 60, color: '#52616b' }
    ],
    door: { x: 760, y: 350, width: 36, height: 60 }
  },
  { 
    // Level 3 layout.
    background:'../assets/level3-scene1.png',
    platforms: [
      { x: 0, y: 540, width: 135, height: 60, color: '#52616b' },
      { x: 220, y: 465, width: 35, height: 20, color: '#90be6d' },
      { x: 300, y: 465, width: 35, height: 20, color: '#90be6d' },
      { x: 375, y: 390, width: 30, height: 20, color: '#43aa8b' },
      { x: 455, y: 390, width: 35, height: 20, color: '#43aa8b' },
      { x: 675, y: 440, width: 125, height: 20, color: '#f9c74f' }
    ],
    stars: [
      { x: 145, y: 480, size: 22 },
      { x: 300, y: 420, size: 22 },
      { x: 610, y: 270, size: 22 },
      { x: 470, y: 370, size: 22 }
    ],
    traps: [
      { x: 135, y: 540, width: 35, height: 60, color: '#52616b' },
      { x: 255, y: 465, width: 45, height: 20, color: '#90be6d' },
      { x: 405, y: 390, width: 50, height: 20, color: '#43aa8b' }
    ],
    movingPlatforms: [
      { x: 610, y: 335, width: 60, height: 20, minX: 500, maxX: 740, speed: 110 }
    ],
    enemies: [
      { x: 245, y: 440, width: 28, height: 25, minX: 230, maxX: 320, speed: 90 },
      { x: 415, y: 365, width: 28, height: 25, minX: 375, maxX: 462, speed: 90 }
    ],
    door: { x: 710, y: 390, width: 36, height: 60, relocation: { x: 68, y: 490 } }
  },
  {
    // Level 4 layout.
    background:'../assets/level4-scene1.png',
    platforms: [
      { x: 0, y: 540, width: 300, height: 60, color: '#52616b' },
      { x: 390, y: 540, width: 160, height: 60, color: '#52616b' },
      { x: 650, y: 540, width: 150, height: 60, color: '#52616b' },
      { x: 150, y: 465, width: 130, height: 20, color: '#2a9d8f', spikeTrap: true, spikeWidth: 48 },
      { x: 185, y: 540, width: 50, height: 60, color: '#52616b', spikeTrap: true, spikeWidth: 32 },
      { x: 330, y: 390, width: 130, height: 20, color: '#e9c46a', spikeTrap: true, spikeWidth: 48 },
      { x: 675, y: 420, width: 125, height: 20, color: '#e76f51', spikeTrap: true, spikeWidth: 48, spikeOffsetX: -20 }
    ],
    stars: [
      { x: 185, y: 350, size: 22 },
      { x: 155, y: 500, size: 22 },
      { x: 400, y: 500, size: 22 },
      { x: 580, y: 200, size: 22 },
      { x: 650, y: 500, size: 22 }
    ],
    traps: [
      { x: 300, y: 540, width: 90, height: 60, color: '#52616b' },
      { x: 550, y: 540, width: 100, height: 60, color: '#52616b' }
    ],
    movingPlatforms: [
      { x: 450, y: 285, width: 70, height: 20, minX: 460, maxX: 550, speed: 100 }
    ],
    enemies: [
      { x: 250, y: 515, width: 28, height: 25, minX: 290, maxX: 400, speed: 90 },
      { x: 500, y: 515, width: 28, height: 25, minX: 500, maxX: 650, speed: 90 }
    ],
    door: { x: 760, y: 350, width: 36, height: 60, relocation: { x: 68, y: 490 } }
  }

];

// Phaser scene that creates and runs the selected platform level.
class PlatformLevel extends Phaser.Scene {
  constructor() {
    super({ key: 'PlatformLevel' });
  }

  // Load the images and sounds used in the level.
  preload() {
    const level = selectedLevelData;
    if (!level?.background) {
      throw new Error('The selected level does not have a background image.');
    }
    this.load.image('level-background', level.background);
    this.load.image('player-idle', '../assets/player_idle.png');
    this.load.image('player-jump', '../assets/player_jump.png');
    this.load.image('player-run', '../assets/player_run.png');
    this.load.audio('fall-sound', '../sound_effects/fall.mp3');
    this.load.audio('jump-sound', '../sound_effects/jump.mp3');
    this.load.audio('walk-sound', '../sound_effects/walk.mp3');
    this.load.audio('enemy-hit-sound', '../sound_effects/hitenemie.mp3');
    this.load.audio('door-sound', '../sound_effects/gothroughdoor.mp3');
    this.load.audio('collect-star-sound', '../sound_effects/collectstar.mp3');
  } 

  // Create level objects, physics, collisions, and controls.
  create() {
    const level = selectedLevelData;
    if (!level) {
      throw new Error('No level data was provided to the Phaser scene.');
    }

    this.cameras.main.setBackgroundColor('#000000');
    this.physics.world.setBounds(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    this.physics.world.setBoundsCollision(true, true, true, false);
    this.game.canvas.setAttribute('aria-label', `Level ${level.number} game canvas`);

    // Draw and scale the level background.
    const backgroundTexture = this.textures.get('level-background').getSourceImage();
    const backgroundScale = Math.min(
      CANVAS_WIDTH / backgroundTexture.width,
      CANVAS_HEIGHT / backgroundTexture.height
    );
    this.add.image(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 'level-background')
      .setDisplaySize(
        backgroundTexture.width * backgroundScale,
        backgroundTexture.height * backgroundScale
      )
      .setDepth(-1);

    // Create solid platforms and their hidden spike hazards.
    this.platforms = level.platforms.map((platform) => {
      const shape = this.add.rectangle(
        platform.x + platform.width / 2,
        platform.y + platform.height / 2,
        platform.width,
        platform.height,
        Phaser.Display.Color.HexStringToColor(platform.color).color
      );
      this.physics.add.existing(shape, true);
      if (platform.spikeTrap) {
        shape.setData('isSpikeTrigger', true);
      }
      return shape;
    });

    // Create spike traps that are triggered by the player walking over their platforms.
    this.spikeTraps = this.platforms
      .map((surface, index) => ({ surface, data: level.platforms[index] }))
      .filter(({ data }) => data.spikeTrap)
      .map(({ surface, data }) => {
        const spikeHeight = 22;
        const spikeWidth = data.spikeWidth ?? data.width;
        const spikeX = data.x + (data.width - spikeWidth) / 2 + (data.spikeOffsetX ?? 0);
        const startsActive = data.spikeActive === true;
        const spikes = this.add.graphics();
        spikes.fillStyle(0xef233c, 1);
        spikes.lineStyle(2, 0xffffff, 1);
        // Draw a series of triangles to represent the spikes.
        for (let x = spikeX; x < spikeX + spikeWidth; x += 16) {
          const triangleWidth = Math.min(16, spikeX + spikeWidth - x);
          spikes.beginPath();
          spikes.moveTo(x, data.y);
          spikes.lineTo(x + triangleWidth / 2, data.y - spikeHeight);
          spikes.lineTo(x + triangleWidth, data.y);
          spikes.closePath();
          spikes.fillPath();
          spikes.strokePath();
        }
        spikes.setDepth(4);
        spikes.setVisible(startsActive);

        // Create a trigger zone above the platform that activates the spike hazard.
        const trigger = this.add.zone(
          data.x + data.width / 2,
          data.y - 2,
          data.width,
          20
        );
        this.physics.add.existing(trigger, true);
        trigger.setData('isSpikeTrigger', true);
        trigger.setData('triggerY', data.y);

        // Create a hidden hazard zone that damages the player when the spikes are active.
        const hazard = this.add.zone(
          spikeX + spikeWidth / 2,
          data.y - spikeHeight / 2,
          spikeWidth,
          spikeHeight
        );
        this.physics.add.existing(hazard, true);
        hazard.body.enable = startsActive;

        return {
          surface,
          trigger,
          spikes,
          hazard,
          timer: 0,
          active: startsActive,
          triggered: startsActive
        };
      });

    // Create disappearing platforms.
    this.trapPlatforms = (level.traps ?? []).map((trap) => {
      const floor = this.add.rectangle(
        trap.x + trap.width / 2,
        trap.y + trap.height / 2,
        trap.width,
        trap.height,
        Phaser.Display.Color.HexStringToColor(trap.color).color
      );
      this.physics.add.existing(floor, true);
      floor.setData('isTrapFloor', true);
      return floor;
    });

    // Create platforms that move between their configured limits.
    this.movingPlatforms = (level.movingPlatforms ?? []).map((platformData) => {
      const platform = this.add.rectangle(
        platformData.x + platformData.width / 2,
        platformData.y + platformData.height / 2,
        platformData.width,
        platformData.height,
        0x3a86ff
      );
      platform.setStrokeStyle(2, 0xffffff);
      this.physics.add.existing(platform);
      platform.body.setAllowGravity(false);
      platform.body.setImmovable(true);
      platform.body.setFrictionX(1);
      platform.body.setVelocityX(platformData.speed);
      platform.setData('minX', platformData.minX);
      platform.setData('maxX', platformData.maxX);
      return platform;
    });

    // Create enemies and set their patrol ranges.
    this.enemies = (level.enemies ?? []).map((enemyData) => {
      const enemy = this.add.rectangle(
        enemyData.x + enemyData.width / 2,
        enemyData.y + enemyData.height / 2,
        enemyData.width,
        enemyData.height,
        0xe63946
      );
      enemy.setStrokeStyle(2, 0xffffff);
      this.physics.add.existing(enemy);
      enemy.body.setAllowGravity(false);
      enemy.body.setImmovable(true);
      enemy.body.setVelocityX(enemyData.speed);
      enemy.setData('minX', enemyData.minX);
      enemy.setData('maxX', enemyData.maxX);
      return enemy;
    });

    // Build the exit door and its optional relocation points.
    if (level.door) {
      const doorX = level.door.x;
      const doorY = level.door.y;
      const doorCenterX = doorX + level.door.width / 2;
      const doorCenterY = doorY + level.door.height / 2;
      const doorFrame = this.add.rectangle(
        doorCenterX,
        doorCenterY,
        level.door.width + 8,
        level.door.height + 8,
        0x38231b
      );
      doorFrame.setStrokeStyle(3, 0xf4d35e);
      doorFrame.setDepth(1);

      // Create the door opening rectangle that represents the area the player must reach to leave and win.
      const doorOpening = this.add.rectangle(
        doorCenterX,
        doorCenterY,
        level.door.width,
        level.door.height,
        0x100d0b
      );
      doorOpening.setDepth(2);

      // Create the door panel and knob that visually represent the exit door.
      const doorPanel = this.add.rectangle(
        level.door.width / 2,
        0,
        level.door.width - 4,
        level.door.height - 4,
        0x7b2d26
      );
      doorPanel.setStrokeStyle(2, 0x4a211d);
      const doorKnob = this.add.circle(
        level.door.width - 10,
        0,
        3,
        0xf4d35e
      );
      this.exitDoorPanel = this.add.container(
        doorX + 2,
        doorCenterY,
        [doorPanel, doorKnob]
      );
      this.exitDoorPanel.setDepth(3);

      this.exitDoor = this.add.zone(
        doorCenterX,
        doorCenterY,
        level.door.width,
        level.door.height
      );
      this.physics.add.existing(this.exitDoor, true);
      this.exitDoor.setData(
        'relocations',
        level.door.relocations ?? (level.door.relocation ? [level.door.relocation] : [])
      );
      this.exitDoor.setData('relocationIndex', 0);
      this.exitDoorFrame = doorFrame;
      this.exitDoorOpening = doorOpening;
      this.doorWidth = level.door.width;
    }

    // Place collectible stars and initialize the score display.
    this.stars = level.stars.map((star) => {
      const collectible = this.add.star(
        star.x + star.size / 2,
        star.y + star.size / 2,
        5,
        star.size * 0.25,
        star.size / 2,
        0xffd700
      );
      collectible.setStrokeStyle(2, 0xffffff);
      this.physics.add.existing(collectible, true);
      return collectible;
    });

    // Load the current player's score and display it on the screen.
    this.loadPlayerScore();
    this.scoreText = this.add.text(24, 72, `Score: ${this.score}`, {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#f4d35e'
    });
    this.scoreStatusText = this.add.text(24, 96, this.scoreStatus, {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#f8a5a5'
    });

    // Create the player and connect level collisions and interactions.
    this.player = this.physics.add.sprite(86, 520, 'player-idle');
    this.player.setDisplaySize(40, 40);
    this.player.body.setCollideWorldBounds(true);
    this.walkSound = this.sound.add('walk-sound', { loop: true });
    this.physics.add.collider(
      this.player,
      this.platforms,
      this.triggerSpikeTrap,
      null,
      this
    );
    // Add collision detection for the player with trap platforms, moving platforms, spike traps, enemies, stars, and the exit door.
    this.physics.add.collider(
      this.player,
      this.trapPlatforms,
      this.removeTrapFloor,
      null,
      this
    );
    // Add collision detection for the player with moving platforms, spike traps, enemies, stars, and the exit door.
    this.physics.add.collider(this.player, this.movingPlatforms);
    this.physics.add.overlap(
      this.player,
      this.spikeTraps.map((trap) => trap.trigger),
      this.triggerSpikeTrap,
      null,
      this
    );
    // Add overlap detection for the player with spike hazards, enemies, stars, and the exit door.
    this.physics.add.overlap(
      this.player,
      this.spikeTraps.map((trap) => trap.hazard),
      this.hitHazard,
      null,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.hitEnemy,
      null,
      this
    );
    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      null,
      this
    );
    if (this.exitDoor) {
      this.physics.add.overlap(
        this.player,
        this.exitDoor,
        this.reachExitDoor,
        null,
        this
      );
    }
    

    // Display instructions and prepare keyboard controls.
    this.add.text(24, 18, `LEVEL ${level.number}`, {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#f8f9fa'
    });
    this.add.text(24, 45, 'Move: A / D or arrows   Jump: W / up / space', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#f8f9fa'
    });

    // keys to move n control the user
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys('A,D,W');
    this.jumpKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.input.keyboard.addCapture([
      Phaser.Input.Keyboard.KeyCodes.LEFT,
      Phaser.Input.Keyboard.KeyCodes.RIGHT,
      Phaser.Input.Keyboard.KeyCodes.UP,
      Phaser.Input.Keyboard.KeyCodes.SPACE
    ]);
  }

  // Load the current player's saved score information.
  loadPlayerScore() {
    this.score = 0;
    this.scoreStatus = '';
    this.rankingUsername = sessionStorage.getItem('currentUser');


    if (!this.rankingUsername) {
      this.scoreStatus = 'Log in to save scores to rankings';
      return;
    }

    try {
      const storedUser = localStorage.getItem(this.rankingUsername);
      if (!storedUser) {
        this.scoreStatus = 'Could not find your account score';
        return;
      }

      const user = JSON.parse(storedUser);
      if (!user || user.username !== this.rankingUsername) {
        this.scoreStatus = 'Could not load your account score';
        return;
      }

    } catch (error) {
      this.scoreStatus = 'Could not load your saved score';
      console.error('Unable to load the player score.', error);
    }
  }

  // Collect a star, play its sound, and add points.
  collectStar(player, star) {
    if (!star.active || star.getData('collected')) {
      return;
    }

    star.setData('collected', true);
    star.body.enable = false;
    this.sound.play('collect-star-sound');
    this.addScore(STAR_SCORE);
    this.tweens.add({
      targets: star,
      alpha: 0,
      scale: 1.5,
      duration: 150,
      onComplete: () => star.destroy()
    });
  }

  // Add points and refresh the score display.
  addScore(points) {
    this.score += points;
    this.scoreText.setText(`Score: ${this.score}`);
  }

  // Save the completed level score and unlock progress.
  saveCompletedScore() {
    if (!this.rankingUsername) {
      this.scoreStatusText.setText('Log in to save scores to rankings');
      return;
    }

    try {
      const storedUser = localStorage.getItem(this.rankingUsername);
      if (!storedUser) {
        this.scoreStatusText.setText('Score not saved: account not found');
        return;
      }

      const user = JSON.parse(storedUser);
      if (!user || user.username !== this.rankingUsername) {
        this.scoreStatusText.setText('Score not saved: account could not be loaded');
        return;
      }

      const previousBest = Number.isFinite(user.score) && user.score >= 0
        ? user.score
        : 0;
      const levelScores = user.levelScores &&
        typeof user.levelScores === 'object' &&
        !Array.isArray(user.levelScores)
        ? user.levelScores
        : {};
      const levelKey = selectedLevelData.number;
      levelScores[levelKey] = this.score;
      user.levelScores = levelScores;
      const totalLevelScore = LEVELS.reduce((total, _, index) => {
        const levelScore = levelScores[index + 1];
        return total + (
          Number.isFinite(levelScore) && levelScore >= 0 ? levelScore : 0
        );
      }, 0);
      user.score = Math.max(previousBest, totalLevelScore);
      const previouslyUnlocked = Number.isInteger(user.maxUnlockedLevel)
        ? Math.min(Math.max(user.maxUnlockedLevel, 1), LEVELS.length)
        : 1;
      user.maxUnlockedLevel = Math.max(
        previouslyUnlocked,
        Math.min(selectedLevelData.number + 1, LEVELS.length)
      );
      const completedLevels = Array.isArray(user.completedLevels)
        ? user.completedLevels.filter(
          (levelNumber) => Number.isInteger(levelNumber) &&
            levelNumber >= 1 &&
            levelNumber <= LEVELS.length
        )
        : [];
      if (!completedLevels.includes(selectedLevelData.number)) {
        completedLevels.push(selectedLevelData.number);
      }
      user.completedLevels = completedLevels;
      localStorage.setItem(this.rankingUsername, JSON.stringify(user));
      this.scoreStatusText.setText('');
    } catch (error) {
      this.scoreStatusText.setText('Score not saved: storage error');
      console.error('Unable to save the completed level score.', error);
    }
  }

  // Clear the current level score after a death.
  resetScoreAfterDeath() {
    this.score = 0;
    this.scoreText.setText('Score: 0');
  }

  // Record a death in the current player's account.
  recordDeath() {
    if (!this.rankingUsername) {
      return;
    }

    try {
      const storedUser = localStorage.getItem(this.rankingUsername);
      const user = storedUser ? JSON.parse(storedUser) : null;
      if (!user || user.username !== this.rankingUsername) {
        console.error('Unable to record the player death: account could not be loaded.');
        return;
      }

      const deaths = Number.isInteger(user.deaths) && user.deaths >= 0
        ? user.deaths
        : 0;
      user.deaths = deaths + 1;
      localStorage.setItem(this.rankingUsername, JSON.stringify(user));
    } catch (error) {
      console.error('Unable to save the player death count.', error);
    }
  }

  // Remove a disappearing platform after the player lands on it.
  removeTrapFloor(player, floor) {
    if (!floor.active || !floor.body?.enable || !floor.getData('isTrapFloor')) {
      return;
    }

    floor.setData('isTrapFloor', false);
    floor.body.enable = false;
    this.tweens.add({
      targets: floor,
      alpha: 0,
      scaleY: 0,
      duration: 100,
      onComplete: () => floor.destroy()
    });
  }

  // Start a spike trap when the player walks over its trigger.
  triggerSpikeTrap(player, surface) {
    if (
      !surface.getData('isSpikeTrigger') ||
      !player.body.blocked.down ||
      player.body.velocity.x === 0 ||
      player.body.bottom > (surface.getData('triggerY') ?? surface.body.top) + 5
    ) {
      return;
    }

    const trap = this.spikeTraps.find(
      (spikeTrap) => spikeTrap.surface === surface || spikeTrap.trigger === surface
    );
    if (!trap || trap.triggered) {
      return;
    }

    trap.triggered = true;
    trap.timer = 300;
  }

  // Handling contact with an active spike hazard.
  hitHazard() {
    if (!this.levelFinished) {
      this.sound.play('enemy-hit-sound');
      this.die();
    }
  }

  // Handlng contact with an enemy.
  hitEnemy() {
    if (!this.levelFinished) {
      this.sound.play('enemy-hit-sound');
      this.die();
    }
  }

  // Record the death, reset the score, and restart the level.
  die() {
    this.walkSound?.stop();
    this.recordDeath();
    this.resetScoreAfterDeath();
    this.scene.restart();
  }

  // Relocating the exit door or complete the level.
  reachExitDoor() {
    if (this.levelFinished) {
      return;
    }

    const relocations = this.exitDoor.getData('relocations');
    const relocationIndex = this.exitDoor.getData('relocationIndex');
    if (relocationIndex >= relocations.length) {
      this.finishLevel();
      return;
    }

    const relocation = relocations[relocationIndex];
    this.exitDoor.setData('relocationIndex', relocationIndex + 1);
    this.exitDoor.body.enable = false;
    this.tweens.add({
      targets: [
        this.exitDoorFrame,
        this.exitDoorOpening,
        this.exitDoorPanel
      ],
      alpha: 0,
      duration: 180,
      onComplete: () => {
        const centerX = relocation.x + this.doorWidth / 2;
        const centerY = relocation.y + this.exitDoor.body.height / 2;
        this.exitDoorFrame.setPosition(centerX, centerY);
        this.exitDoorOpening.setPosition(centerX, centerY);
        this.exitDoorPanel.setPosition(relocation.x + 2, centerY);
        this.exitDoor.setPosition(centerX, centerY);
        this.exitDoor.body.updateFromGameObject();
        this.tweens.add({
          targets: [
            this.exitDoorFrame,
            this.exitDoorOpening,
            this.exitDoorPanel
          ],
          alpha: 1,
          duration: 180,
          onComplete: () => {
            this.exitDoor.body.enable = true;
          }
        });
      }
    });
  }

  // Play the level-completion sequence and return to the map.
  finishLevel() {
    if (this.levelFinished) {
      return;
    }

    this.levelFinished = true;
    this.walkSound?.stop();
    this.sound.play('door-sound');
    this.addScore(WIN_SCORE);
    this.saveCompletedScore();
    this.player.body.setVelocity(0, 0);
    this.player.body.enable = false;
    const approachDirection = this.player.x < this.exitDoor.x ? -1 : 1;
    const doorFrontX = this.exitDoor.x +
      approachDirection * (this.exitDoor.body.width / 2 + this.player.displayWidth / 2 + 4);
    this.player.setFlipX(approachDirection > 0);

    // Animate the player moving to the front of the door, opening the door, and then moving through it.
    this.tweens.add({
      targets: this.player,
      x: doorFrontX,
      duration: 250,
      ease: 'Sine.easeOut',
      // After the player reaches the front of the door, animate the door opening and then move the player through it.
      onComplete: () => {
        this.tweens.add({
          targets: this.exitDoorPanel,
          angle: approachDirection < 0 ? -75 : 75,
          duration: 300,
          ease: 'Sine.easeInOut',
          // After the door opens, animate the player moving through it and fading out.
          onComplete: () => {
            this.tweens.add({
              targets: this.player,
              x: this.exitDoor.x,
              y: this.exitDoor.y,
              alpha: 0,
              duration: 350,
              ease: 'Sine.easeIn',
              // After the player moves through the door, display the level completion message and return to the map.
              onComplete: () => {
                this.add.text(
                  CANVAS_WIDTH / 2,
                  CANVAS_HEIGHT / 2,
                  `LEVEL ${selectedLevelData.number} COMPLETED!`,
                  {
                    fontFamily: 'monospace',
                    fontSize: '30px',
                    color: '#f4d35e',
                    backgroundColor: '#000000',
                    padding: { x: 16, y: 10 }
                  }
                ).setOrigin(0.5).setDepth(10);
                this.add.text(
                  CANVAS_WIDTH / 2,
                  CANVAS_HEIGHT / 2 + 42,
                  'Returning to map...',
                  {
                    fontFamily: 'monospace',
                    fontSize: '16px',
                    color: '#f8f9fa'
                  }
                ).setOrigin(0.5).setDepth(10);

                this.time.delayedCall(1200, () => {
                  this.tweens.add({
                    targets: this.exitDoorPanel,
                    angle: 0,
                    duration: 300,
                    ease: 'Sine.easeInOut',
                    onComplete: () => {
                      selectedLevelData.onLevelComplete();
                    }
                  });
                });
              }
            });
          }
        });
      }
    });
  }

  // Update hazards, moving objects, player movement, and animations.
  update(_time, delta) {
    if (this.levelFinished) {
      return;
    }

    // Check if the player has fallen below the bottom of the canvas and trigger a death if yes.
    const body = this.player.body;
    if (body.y > CANVAS_HEIGHT) {
      this.sound.play('fall-sound');
      this.die();
      return;
    }

    // Update the spike traps that have been triggered but are not yet active.
    this.spikeTraps.forEach((trap) => {
      if (trap.triggered && !trap.active) {
        trap.timer -= delta;
        if (trap.timer <= 0) {
          trap.active = true;
          trap.spikes.setVisible(true);
          trap.hazard.body.enable = true;
        }
      }
    });

    // Update the positions of enemies and moving platforms, reversing their direction when they reach their configured limits.
    this.enemies.forEach((enemy) => {
      const enemyBody = enemy.body;
      const minX = enemy.getData('minX');
      const maxX = enemy.getData('maxX');

      if (enemyBody.x <= minX && enemyBody.velocity.x < 0) {
        enemyBody.x = minX;
        enemy.setX(minX + enemyBody.width / 2);
        enemyBody.setVelocityX(Math.abs(enemyBody.velocity.x));
      } else if (enemyBody.x >= maxX && enemyBody.velocity.x > 0) {
        enemyBody.x = maxX;
        enemy.setX(maxX + enemyBody.width / 2);
        enemyBody.setVelocityX(-Math.abs(enemyBody.velocity.x));
      }
    });

    // Update the positions of moving platforms, reversing their direction when they reach their configured limits.
    this.movingPlatforms.forEach((platform) => {
      const platformBody = platform.body;
      const minX = platform.getData('minX');
      const maxX = platform.getData('maxX');
      if (platformBody.x <= minX && platformBody.velocity.x < 0) {
        platformBody.x = minX;
        platform.setX(minX + platformBody.width / 2);
        platformBody.setVelocityX(Math.abs(platformBody.velocity.x));
      } else if (platformBody.x >= maxX && platformBody.velocity.x > 0) {
        platformBody.x = maxX;
        platform.setX(maxX + platformBody.width / 2);
        platformBody.setVelocityX(-Math.abs(platformBody.velocity.x));
      }
    });

    // Update the player's movement based on keyboard input and play the appropriate animations and sounds.
    const left = this.cursors.left.isDown || this.keys.A.isDown;
    const right = this.cursors.right.isDown || this.keys.D.isDown;

    if (left === right) {
      body.setVelocityX(0);
    } else {
      body.setVelocityX(left ? -MOVE_SPEED : MOVE_SPEED);
      this.player.setFlipX(left);
    }

    // Check if the player has pressed the jump key and is currently on the ground, and if yes,make the player jump.
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.keys.W) ||
      Phaser.Input.Keyboard.JustDown(this.jumpKey);
    if (jumpPressed && body.blocked.down) {
      body.setVelocityY(-JUMP_SPEED);
      this.sound.play('jump-sound');
    }

    // Update the player's animation and sound based on whether they are jumping, running, or idle.
    if (!body.blocked.down) {
      this.walkSound.stop();
      this.player.setTexture('player-jump');
    } else if (left !== right) {
      if (!this.walkSound.isPlaying) {
        this.walkSound.play();
      }
      this.player.setTexture('player-run');
    } else {
      this.walkSound.stop();
      this.player.setTexture('player-idle');
    }
  }
}

// Controls the level map, game sessions, and saved progress.
class GameApp {
  // Connect map controls and load the player's progress.
  constructor() {
    this.map = document.getElementById('level-select');
    this.playArea = document.getElementById('play-area');
    this.gameContainer = document.getElementById('game-container');
    this.backButton = document.getElementById('back-to-map');
    this.resetLevelsButton = document.getElementById('reset-levels');
    this.mapStatus = document.getElementById('level-progress-status');
    this.levelCompleteMessage = document.getElementById('level-complete-message');
    this.levelCompleteText = document.getElementById('level-complete-text');
    this.game = null;
    this.maxUnlockedLevel = this.readMaxUnlockedLevel();
    this.completedLevels = this.readCompletedLevels();

    // Connect the level buttons to their click events and start the selected level if it is unlocked.
    LEVELS.forEach((level, index) => {
      document.getElementById(`level${index + 1}`)
        .addEventListener('click', () => {
          if (index + 1 <= this.maxUnlockedLevel) {
            this.startLevel(index + 1, level);
          }
        });
    });
    this.backButton.addEventListener('click', () => this.showMap());
    this.resetLevelsButton.addEventListener('click', () => this.resetLevelProgress());
    this.updateLevelButtons();
  }

  // Find the highest level currently unlocked by the player.
  readMaxUnlockedLevel() {
    const username = sessionStorage.getItem('currentUser');
    if (!username) {
      return 1;
    }

    // Load the player's account data from localStorage and return the maxUnlockedLevel, setting default to 1 if not found or invalid.
    try {
      const storedUser = localStorage.getItem(username);
      const user = storedUser ? JSON.parse(storedUser) : null;
      if (!user || user.username !== username) {
        this.mapStatus.textContent = 'Could not load level progress. Only Level 1 is available.';
        return 1;
      }

      // Ensure the maxUnlockedLevel is valid integer and within the range of available levels.
      const unlocked = Number.isInteger(user.maxUnlockedLevel)
        ? user.maxUnlockedLevel
        : 1;
      return Math.min(Math.max(unlocked, 1), LEVELS.length);
    } catch (error) {
      console.error('Unable to load level progress.', error);
      this.mapStatus.textContent = 'Could not load level progress. Only Level 1 is available.';
      return 1;
    }
  }

  // Show locked, available, or completed artwork for each level.
  updateLevelButtons() {
    LEVELS.forEach((_, index) => {
      const levelNumber = index + 1;
      const button = document.getElementById(`level${levelNumber}`);
      const unlocked = levelNumber <= this.maxUnlockedLevel;
      const doorImage = button.querySelector('img');
      button.disabled = !unlocked;
      button.setAttribute(
        'aria-label',
        unlocked
          ? this.completedLevels.includes(levelNumber)
            ? `Replay completed Level ${levelNumber}`
            : `Play Level ${levelNumber}`
          : `Level ${levelNumber} locked`
      );
      // Update the door image based on whether the level is unlocked or completed.
      doorImage.src = !unlocked
        ? `../assets/door_locked${levelNumber}.png`
        : this.completedLevels.includes(levelNumber)
          ? `../assets/completed_L${levelNumber}.png`
          : `../assets/level${levelNumber}-door.png`;
      doorImage.alt = this.completedLevels.includes(levelNumber)
        ? `Level ${levelNumber} completed`
        : '';
      button.title = unlocked
        ? this.completedLevels.includes(levelNumber)
          ? `Replay completed Level ${levelNumber}`
          : `Play Level ${levelNumber}`
        : `Complete Level ${levelNumber - 1} to unlock`;
    });
  }

  // Load the player's list of completed levels.
  readCompletedLevels() {
    const username = sessionStorage.getItem('currentUser');
    if (!username) {
      return [];
    }

    try {
      const storedUser = localStorage.getItem(username);
      const user = storedUser ? JSON.parse(storedUser) : null;
      if (!user || user.username !== username || !Array.isArray(user.completedLevels)) {
        return [];
      }

      return user.completedLevels.filter(
        (levelNumber) => Number.isInteger(levelNumber) &&
          levelNumber >= 1 &&
          levelNumber <= LEVELS.length
      );
    } catch (error) {
      console.error('Unable to load completed levels.', error);
      this.mapStatus.textContent = 'Could not load completed levels.';
      return [];
    }
  }

  // Reset unlocked and completed level progress without changing scores or deaths.
  resetLevelProgress() {
    const username = sessionStorage.getItem('currentUser');
    if (!username) {
      this.mapStatus.textContent = 'Log in to reset your level progress.';
      return;
    }

    try {
      const storedUser = localStorage.getItem(username);
      const user = storedUser ? JSON.parse(storedUser) : null;
      if (!user || user.username !== username) {
        this.mapStatus.textContent = 'Could not reset progress: account not found.';
        return;
      }

      // Reset the maxUnlockedLevel to 1 and clear the completedLevels array,n save the updated user data back to localStorage.
      user.maxUnlockedLevel = 1;
      user.completedLevels = [];
      localStorage.setItem(username, JSON.stringify(user));
      this.maxUnlockedLevel = 1;
      this.completedLevels = [];
      this.updateLevelButtons();
      this.levelCompleteMessage.hidden = true;
      this.mapStatus.textContent =
        'Progress reset. Level 1 is unlocked; scores and deaths are unchanged.';
    } catch (error) {
      console.error('Unable to reset level progress.', error);
      this.mapStatus.textContent = 'Could not reset level progress due to a storage error.';
    }
  }

  // Open a selected level and create its Phaser game.
  startLevel(number, level) {
    if (number > this.maxUnlockedLevel) {
      return;
    }

    this.game?.destroy(true);
    selectedLevelData = {
      ...level,
      number,
      onLevelComplete: () => this.showMap(number)
    };
    // Hide the map and level completion message, show the play area, and start the Phaser game.
    this.levelCompleteMessage.hidden = true;
    this.map.hidden = true;
    this.playArea.hidden = false;
    document.body.classList.add('is-playing');
    this.playArea.setAttribute('aria-label', `Level ${number} game`);

    // Create a new Phaser game instance with the specified configuration, including canvas size, physics settings, rendering options, scaling mode, and the PlatformLevel scene.
    this.game = new Phaser.Game({
      type: Phaser.AUTO,
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      parent: this.gameContainer,
      backgroundColor: '#000000',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: GRAVITY },
          debug: false
        }
      },
      render: {
        antialias: false,
        pixelArt: true
      },
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      },
      scene: [PlatformLevel]
    });
  }

  // Close the active level and refresh the level map.
  showMap(completedLevel = null) {
    this.game?.destroy(true);
    this.game = null;
    this.playArea.hidden = true;
    this.map.hidden = false;
    document.body.classList.remove('is-playing');
    if (completedLevel !== null) {
      this.levelCompleteText.textContent = `Level ${completedLevel} completed successfully!`;
      this.levelCompleteMessage.hidden = false;
    }
    this.maxUnlockedLevel = this.readMaxUnlockedLevel();
    this.completedLevels = this.readCompletedLevels();
    this.updateLevelButtons();
  }
}

// Start the game map when the game page loads.
export function startGame() {
  new GameApp();
}