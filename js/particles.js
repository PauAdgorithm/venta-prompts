/* ═══════════════════════════════════════════════════════════
   PROMPTFORGE - Interactive Particle System
   Creates a neural network-like background with mouse interaction
   ═══════════════════════════════════════════════════════════ */

class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 150 };
    this.particleCount = this.calculateParticleCount();
    this.connectionDistance = 120;
    this.animationId = null;
    
    // Colors from design system
    this.colors = [
      'rgba(99, 102, 241, 0.8)',   // Violet
      'rgba(139, 92, 246, 0.8)',   // Purple
      'rgba(236, 72, 153, 0.7)',   // Pink
      'rgba(129, 140, 248, 0.6)', // Light violet
    ];
    
    this.init();
  }
  
  calculateParticleCount() {
    const area = window.innerWidth * window.innerHeight;
    return Math.min(Math.floor(area / 15000), 100);
  }
  
  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(new Particle(this));
    }
  }
  
  bindEvents() {
    // Mouse move
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    
    // Mouse leave
    window.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
    
    // Resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.resize();
        this.particleCount = this.calculateParticleCount();
        this.createParticles();
      }, 200);
    });
  }
  
  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.connectionDistance) {
          const opacity = (1 - distance / this.connectionDistance) * 0.5;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
          this.ctx.lineWidth = 1;
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw connections first (behind particles)
    this.drawConnections();
    
    // Update and draw particles
    for (const particle of this.particles) {
      particle.update();
      particle.draw();
    }
    
    this.animationId = requestAnimationFrame(() => this.animate());
  }
  
  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

class Particle {
  constructor(system) {
    this.system = system;
    this.ctx = system.ctx;
    this.canvas = system.canvas;
    
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.baseX = this.x;
    this.baseY = this.y;
    
    this.size = Math.random() * 3 + 1;
    this.baseSize = this.size;
    
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    
    this.color = this.system.colors[Math.floor(Math.random() * this.system.colors.length)];
    this.density = Math.random() * 30 + 1;
    
    // Pulse effect
    this.pulsePhase = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.02 + Math.random() * 0.02;
  }
  
  update() {
    // Natural movement
    this.x += this.vx;
    this.y += this.vy;
    
    // Bounce off edges with padding
    const padding = 50;
    if (this.x < -padding) this.x = this.canvas.width + padding;
    if (this.x > this.canvas.width + padding) this.x = -padding;
    if (this.y < -padding) this.y = this.canvas.height + padding;
    if (this.y > this.canvas.height + padding) this.y = -padding;
    
    // Mouse interaction
    const mouse = this.system.mouse;
    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius) {
        // Repulsion force
        const force = (mouse.radius - distance) / mouse.radius;
        const angle = Math.atan2(dy, dx);
        const pushX = Math.cos(angle) * force * 2;
        const pushY = Math.sin(angle) * force * 2;
        
        this.x -= pushX;
        this.y -= pushY;
        
        // Increase size when near mouse
        this.size = this.baseSize + force * 3;
      } else {
        // Return to base size
        this.size += (this.baseSize - this.size) * 0.1;
      }
    }
    
    // Pulse effect
    this.pulsePhase += this.pulseSpeed;
  }
  
  draw() {
    const pulse = Math.sin(this.pulsePhase) * 0.3 + 1;
    const currentSize = this.size * pulse;
    
    // Outer glow
    const gradient = this.ctx.createRadialGradient(
      this.x, this.y, 0,
      this.x, this.y, currentSize * 3
    );
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, 'transparent');
    
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, currentSize * 3, 0, Math.PI * 2);
    this.ctx.fillStyle = gradient;
    this.ctx.fill();
    
    // Core
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, currentSize, 0, Math.PI * 2);
    this.ctx.fillStyle = this.color;
    this.ctx.fill();
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    window.particleSystem = new ParticleSystem('particles-canvas');
  }
});
