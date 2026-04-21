/**
 * 全螢幕深海馬卡龍魚群 - 修正版
 */

let fishes = [];
let bubbles = [];
let macaronPalette;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 1);
  noStroke();

  // 定義馬卡龍可愛色系
  macaronPalette = [
    color(340, 40, 95), // 粉紅
    color(200, 50, 90), // 嫩藍
    color(55, 50, 98),  // 粉黃
    color(160, 45, 90), // 薄荷綠
    color(280, 40, 95)  // 薰衣草紫
  ];

  // 初始化 15 條魚
  for (let i = 0; i < 15; i++) {
    fishes.push(new Fish());
  }

  // 初始化 40 個泡泡
  for (let i = 0; i < 40; i++) {
    bubbles.push(new Bubble());
  }
}

function draw() {
  // 深藍色海底背景
  background(225, 80, 25); 

  // 先畫泡泡
  for (let b of bubbles) {
    b.update();
    b.display();
  }

  // 再畫魚
  for (let f of fishes) {
    f.update();
    f.display();
  }
}

class Fish {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.speed = random(1, 3);
    this.size = random(60, 100); 
    this.c = random(macaronPalette);
    this.offset = random(1000); // 讓每條魚的擺動節奏錯開
  }

  update() {
    // 向左游動
    this.x -= this.speed;
    // 邊界檢查：游出左邊後從右邊出現
    if (this.x < -this.size * 1.5) {
      this.x = width + this.size * 1.5;
      this.y = random(height);
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    
    // 身體擺動動畫
    let swing = sin(frameCount * 0.1 + this.offset) * 10;
    
    fill(this.c);
    beginShape();
    
    // 幾何魚身頂點 (模擬 Escher 鑲嵌魚形)
    // 嘴部
    vertex(0, 0); 
    
    // 背部與魚鰭
    vertex(this.size * 0.3, -this.size * 0.2 + swing * 0.2);
    vertex(this.size * 0.6, -this.size * 0.4 + swing * 0.5);
    vertex(this.size * 0.8, -this.size * 0.1 + swing);
    
    // 尾巴 (凹陷處，用來卡合別人的嘴巴)
    vertex(this.size * 1.2, -this.size * 0.3 + swing * 1.2);
    vertex(this.size, 0 + swing); // 尾巴中點
    vertex(this.size * 1.2, this.size * 0.3 + swing * 1.2);
    
    // 腹部與下魚鰭
    vertex(this.size * 0.8, this.size * 0.1 + swing);
    vertex(this.size * 0.6, this.size * 0.4 + swing * 0.5);
    vertex(this.size * 0.3, this.size * 0.2 + swing * 0.2);
    
    endShape(CLOSE);
    pop();
  }
}

class Bubble {
  constructor() {
    this.reset();
    this.y = random(height); // 初始隨機分佈高度
  }

  reset() {
    this.x = random(width);
    this.y = height + random(10, 100);
    this.r = random(3, 10);
    this.speed = random(1, 2.5);
  }

  update() {
    this.y -= this.speed;
    // 輕微左右晃動
    this.x += sin(frameCount * 0.05 + this.y) * 0.5;
    if (this.y < -50) this.reset();
  }

  display() {
    fill(0, 0, 100, 0.3); // 半透明白色
    ellipse(this.x, this.y, this.r * 2);
  }
}

// 監聽視窗大小變化，保持全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}