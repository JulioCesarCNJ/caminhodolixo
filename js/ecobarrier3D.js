/**
 * ecobarrier3D.js
 * Modelo 3D rotativo da Ecobarreira do Diego Saldanha
 * Sistema de captura de lixo em rios
 */

class EcoBarrier3D {
    constructor(canvasId) {
        console.log('Inicializando EcoBarrier3D...', 'Canvas ID:', canvasId);
        
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error('Canvas da ecobarreira não encontrado:', canvasId);
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) {
            console.error('Não foi possível obter contexto 2D da ecobarreira');
            return;
        }
        
        // Definir dimensões
        this.width = 800;
        this.height = 400;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        console.log('Canvas ecobarreira configurado:', this.width, 'x', this.height);
        
        // Estado da rotação
        this.rotation = { x: 0.2, y: 0, z: 0 };
        this.autoRotate = true;
        this.scale = 1;
        this.time = 0;
        
        // Cores
        this.colors = {
            barrier: '#2563eb',
            net: '#059669',
            frame: '#374151',
            water: '#0ea5e9',
            debris: '#f59e0b',
            plastic: '#ef4444'
        };
        
        // Partículas
        this.debris = [];
        this.initDebris();
        
        // Iniciar animação
        this.animate();
        console.log('✅ EcoBarrier3D inicializada com sucesso!');
    }
    
    initDebris() {
        for (let i = 0; i < 15; i++) {
            this.debris.push({
                x: -200 + Math.random() * 400,
                y: -50 + Math.random() * 100,
                z: -50 + Math.random() * 100,
                vx: 1 + Math.random() * 2,
                vy: (Math.random() - 0.5) * 0.5,
                vz: (Math.random() - 0.5) * 0.5,
                size: 3 + Math.random() * 4,
                captured: false,
                type: Math.random() > 0.5 ? 'plastic' : 'debris'
            });
        }
    }
    
    project3D(x, y, z) {
        // Rotação simples
        const cos = Math.cos;
        const sin = Math.sin;
        
        // Rotação Y
        const x1 = x * cos(this.rotation.y) - z * sin(this.rotation.y);
        const z1 = x * sin(this.rotation.y) + z * cos(this.rotation.y);
        
        // Rotação X
        const y2 = y * cos(this.rotation.x) - z1 * sin(this.rotation.x);
        const z2 = y * sin(this.rotation.x) + z1 * cos(this.rotation.x);
        
        // Projeção
        const distance = 300;
        const scale = distance / (distance + z2);
        
        return {
            x: this.width / 2 + x1 * scale,
            y: this.height / 2 + y2 * scale,
            z: z2,
            scale: scale
        };
    }
    
    drawBarrier() {
        const ctx = this.ctx;
        
        // Estrutura principal
        const points = [
            // Base
            [-80, 40, -20], [80, 40, -20], [80, 40, 20], [-80, 40, 20],
            // Topo
            [-80, -40, -20], [80, -40, -20], [80, -40, 20], [-80, -40, 20]
        ];
        
        const projected = points.map(p => this.project3D(p[0], p[1], p[2]));
        
        // Desenhar faces
        ctx.fillStyle = this.colors.barrier;
        ctx.strokeStyle = this.colors.frame;
        ctx.lineWidth = 2;
        
        // Face frontal
        ctx.beginPath();
        ctx.moveTo(projected[0].x, projected[0].y);
        ctx.lineTo(projected[1].x, projected[1].y);
        ctx.lineTo(projected[5].x, projected[5].y);
        ctx.lineTo(projected[4].x, projected[4].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Rede de captura
        ctx.strokeStyle = this.colors.net;
        ctx.lineWidth = 1;
        
        for (let i = -60; i <= 60; i += 15) {
            const top = this.project3D(i, -40, 0);
            const bottom = this.project3D(i, 40, 0);
            
            ctx.beginPath();
            ctx.moveTo(top.x, top.y);
            ctx.lineTo(bottom.x, bottom.y);
            ctx.stroke();
        }
        
        for (let i = -30; i <= 30; i += 10) {
            const left = this.project3D(-60, i, 0);
            const right = this.project3D(60, i, 0);
            
            ctx.beginPath();
            ctx.moveTo(left.x, left.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
        }
    }
    
    drawDebris() {
        this.debris.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.z += particle.vz;
            
            // Verificar captura
            if (particle.x > -80 && particle.x < 80 && 
                particle.y > -40 && particle.y < 40 && 
                !particle.captured) {
                particle.captured = true;
                particle.vx *= 0.1;
                particle.vy *= 0.1;
            }
            
            // Reset
            if (particle.x > 300) {
                particle.x = -200;
                particle.captured = false;
                particle.vx = 1 + Math.random() * 2;
            }
            
            const projected = this.project3D(particle.x, particle.y, particle.z);
            
            this.ctx.fillStyle = particle.type === 'plastic' ? this.colors.plastic : this.colors.debris;
            this.ctx.beginPath();
            this.ctx.arc(projected.x, projected.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
    
    drawInfo() {
        const ctx = this.ctx;
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Ecobarreira 3D - Sistema de Captura', this.width / 2, 30);
        
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('💧 Captura resíduos flutuantes', 20, this.height - 60);
        ctx.fillText('🌱 Tecnologia sustentável', 20, this.height - 40);
        ctx.fillText('🔄 Funcionamento automático', 20, this.height - 20);
        
        const captured = this.debris.filter(d => d.captured).length;
        ctx.textAlign = 'right';
        ctx.fillText(`Capturado: ${captured}/${this.debris.length}`, this.width - 20, this.height - 20);
    }
    
    toggleRotation() {
        this.autoRotate = !this.autoRotate;
        console.log('Auto-rotação:', this.autoRotate ? 'ligada' : 'desligada');
    }
    
    resetView() {
        this.rotation = { x: 0.2, y: 0, z: 0 };
        this.scale = 1;
        this.autoRotate = true;
        console.log('Vista resetada');
    }
    
    animate() {
        this.time += 1;
        
        // Limpar
        this.ctx.fillStyle = '#0f172a';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Auto-rotação
        if (this.autoRotate) {
            this.rotation.y += 0.01;
        }
        
        // Desenhar
        this.drawBarrier();
        this.drawDebris();
        this.drawInfo();
        
        requestAnimationFrame(() => this.animate());
    }
}

// Exportar para uso global
window.EcoBarrier3D = EcoBarrier3D;