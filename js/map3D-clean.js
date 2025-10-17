/**
 * map3D-clean.js
 * Mapa 3D do Brasil com rios do Centro-Oeste
 * Visualização do "Caminho do Lixo"
 */

class Map3D {
    constructor(canvasId) {
        console.log('Inicializando Map3D...', canvasId);
        
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            throw new Error(`Canvas com ID "${canvasId}" não foi encontrado`);
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.updateCanvasSize();
        
        // Propriedades do mapa 3D avançadas
        this.rotation = { x: 0, y: 0, z: 0 };
        this.autoRotate = true;
        this.time = 0;
        this.perspective = 800;
        this.depth = 0;
        this.tilt = 0;
        this.zoom = 1;
        this.lightSource = { x: -200, y: -300, z: 500 };
        
        // Inicializar dados do Brasil e rios
        this.initBrazilMap();
        this.initRivers();
        this.initParticles();
        
        this.setupEventListeners();
        this.animate();
        
        console.log('Map3D inicializado com mapa 3D animado');
    }
    
    updateCanvasSize() {
        this.width = this.canvas.clientWidth;
        this.height = this.canvas.clientHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.updateCanvasSize();
        });
    }
    
    initBrazilMap() {
        // Coordenadas mais precisas e realistas do Brasil
        this.brazilCoords = [
            // Norte - contorno mais suave
            {x: 300, y: 80}, {x: 350, y: 75}, {x: 400, y: 80}, {x: 450, y: 85},
            {x: 500, y: 95}, {x: 540, y: 110}, {x: 570, y: 130},
            // Nordeste - formato característico
            {x: 600, y: 150}, {x: 630, y: 180}, {x: 650, y: 220}, {x: 660, y: 260},
            {x: 665, y: 300}, {x: 660, y: 340}, {x: 650, y: 380},
            // Sudeste - curvatura natural
            {x: 630, y: 420}, {x: 600, y: 450}, {x: 560, y: 470}, {x: 520, y: 480},
            // Sul - formato arredondado
            {x: 480, y: 485}, {x: 440, y: 480}, {x: 400, y: 470}, {x: 360, y: 455},
            {x: 320, y: 435}, {x: 280, y: 410},
            // Oeste - linha mais reta
            {x: 240, y: 380}, {x: 210, y: 340}, {x: 190, y: 300}, {x: 180, y: 260},
            {x: 180, y: 220}, {x: 190, y: 180}, {x: 210, y: 140}, {x: 240, y: 110}
        ];
        
        // Centro-Oeste mais limpo
        this.centroOeste = [
            {x: 290, y: 270}, {x: 370, y: 260}, {x: 420, y: 280},
            {x: 430, y: 330}, {x: 410, y: 380}, {x: 360, y: 390},
            {x: 310, y: 380}, {x: 280, y: 340}, {x: 275, y: 300}
        ];
        
        // Cidades principais apenas
        this.cities = [
            {name: 'Brasília', x: 370, y: 320, size: 6, color: '#fbbf24'},
            {name: 'Cuiabá', x: 320, y: 340, size: 5, color: '#f59e0b'},
            {name: 'Campo Grande', x: 320, y: 370, size: 5, color: '#f59e0b'}
        ];
    }
    
    initRivers() {
        this.rivers = {
            tocantins: {
                name: 'Tocantins',
                color: '#3b82f6',
                width: 4,
                path: [
                    {x: 380, y: 320}, {x: 420, y: 290}, {x: 460, y: 260}, 
                    {x: 500, y: 230}, {x: 540, y: 200}, {x: 580, y: 170}
                ]
            },
            saofrancisco: {
                name: 'São Francisco',
                color: '#eab308',
                width: 5,
                path: [
                    {x: 390, y: 340}, {x: 430, y: 350}, {x: 470, y: 360}, 
                    {x: 510, y: 370}, {x: 550, y: 380}, {x: 590, y: 390}
                ]
            },
            paraguai: {
                name: 'Paraguai',
                color: '#06b6d4',
                width: 3,
                path: [
                    {x: 320, y: 350}, {x: 300, y: 380}, {x: 280, y: 410}, 
                    {x: 260, y: 440}, {x: 240, y: 470}
                ]
            },
            parana: {
                name: 'Paraná',
                color: '#10b981',
                width: 4,
                path: [
                    {x: 330, y: 380}, {x: 310, y: 410}, {x: 290, y: 440}, 
                    {x: 270, y: 470}, {x: 250, y: 500}
                ]
            }
        };
    }
    
    initParticles() {
        this.particles = [];
        // Criar sistema de partículas avançado
        Object.keys(this.rivers).forEach(riverKey => {
            for (let i = 0; i < 6; i++) {
                this.particles.push({
                    river: riverKey,
                    progress: Math.random(),
                    speed: 0.003 + Math.random() * 0.005,
                    size: 2 + Math.random() * 1.5,
                    color: `hsl(${0 + Math.random() * 30}, 85%, ${45 + Math.random() * 20}%)`,
                    opacity: 0.7 + Math.random() * 0.3,
                    type: 'pollution',
                    height: Math.random() * 20,
                    wobble: Math.random() * Math.PI * 2,
                    wobbleSpeed: 0.5 + Math.random() * 1.5,
                    trail: [],
                    energy: 0.8 + Math.random() * 0.4
                });
            }
        });
    }
    
    render() {
        const ctx = this.canvas.getContext('2d');
        
        // Limpar canvas
        ctx.clearRect(0, 0, this.width, this.height);
        
        // Fundo oceânico com efeito de profundidade
        const bgGradient = ctx.createRadialGradient(
            this.width/2, this.height/2, 0,
            this.width/2, this.height/2, Math.max(this.width, this.height)/2
        );
        bgGradient.addColorStop(0, '#5B7EE8');
        bgGradient.addColorStop(0.3, '#4F7FE8');
        bgGradient.addColorStop(0.7, '#4169E1');
        bgGradient.addColorStop(1, '#1E40AF');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, this.width, this.height);
        
        // Efeito de ondas no oceano
        this.drawOceanWaves(ctx);
        
        // Aplicar transformação 3D avançada
        ctx.save();
        
        // Centro da tela
        const centerX = this.width / 2;
        const centerY = this.height / 2;
        
        ctx.translate(centerX, centerY);
        
        // Aplicar rotações 3D
        ctx.scale(this.zoom, this.zoom);
        ctx.transform(
            Math.cos(this.rotation.y), 
            Math.sin(this.rotation.x) * Math.sin(this.rotation.y),
            -Math.sin(this.rotation.y), 
            Math.cos(this.rotation.x),
            this.depth * Math.sin(this.rotation.y),
            this.depth * Math.sin(this.rotation.x)
        );
        
        // Inclinação perspectiva
        ctx.transform(1, this.tilt, 0, 1, 0, 0);
        
        ctx.translate(-centerX, -centerY);
        
        // Desenhar sombra projetada do mapa
        this.drawMapShadow(ctx);
        
        // Desenhar elementos do mapa com profundidade
        this.drawBrazil3D(ctx);
        this.drawRivers3D(ctx);
        this.drawParticles3D(ctx);
        
        ctx.restore();
        
        // Efeitos de atmosfera
        this.drawAtmosphere(ctx);
        
        // Informações na tela
        this.drawInfo();
    }
    
    drawMapShadow(ctx) {
        // Sombra projetada do mapa
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = '#000000';
        
        // Offset da sombra baseado na rotação
        const shadowOffsetX = 15 + this.rotation.y * 30;
        const shadowOffsetY = 15 + this.rotation.x * 20;
        
        ctx.translate(shadowOffsetX, shadowOffsetY);
        
        ctx.beginPath();
        this.brazilCoords.forEach((coord, index) => {
            const scaledX = coord.x * (this.width / 800);
            const scaledY = coord.y * (this.height / 700);
            if (index === 0) ctx.moveTo(scaledX, scaledY);
            else ctx.lineTo(scaledX, scaledY);
        });
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }

    drawBrazil3D(ctx) {
        // Calcular iluminação
        const lightIntensity = this.calculateLighting(0, 0, 50);
        
        // Gradiente 3D para o Brasil
        const centerX = 400 * (this.width / 800);
        const centerY = 300 * (this.height / 700);
        const brazilGradient = ctx.createRadialGradient(
            centerX - this.lightSource.x * 0.001, 
            centerY - this.lightSource.y * 0.001, 0,
            centerX, centerY, 250
        );
        
        const baseColor = `hsl(140, ${60 + lightIntensity * 20}%, ${40 + lightIntensity * 15}%)`;
        const shadowColor = `hsl(140, ${40 + lightIntensity * 10}%, ${20 + lightIntensity * 8}%)`;
        
        brazilGradient.addColorStop(0, baseColor);
        brazilGradient.addColorStop(0.7, shadowColor);
        brazilGradient.addColorStop(1, '#047857');
        
        // Desenhar Brasil com efeito 3D
        ctx.fillStyle = brazilGradient;
        ctx.strokeStyle = '#064e3b';
        ctx.lineWidth = 3;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetX = 8;
        ctx.shadowOffsetY = 12;
        
        ctx.beginPath();
        this.brazilCoords.forEach((coord, index) => {
            const scaledX = coord.x * (this.width / 800);
            const scaledY = coord.y * (this.height / 700);
            // Adicionar variação de altura baseada na posição
            const height = Math.sin((scaledX + scaledY) * 0.01 + this.time) * 2;
            if (index === 0) ctx.moveTo(scaledX, scaledY + height);
            else ctx.lineTo(scaledX, scaledY + height);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Reset sombra
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        // Centro-Oeste com efeito 3D
        const coGradient = ctx.createRadialGradient(
            350 * (this.width / 800), 340 * (this.height / 700), 0,
            350 * (this.width / 800), 340 * (this.height / 700), 80
        );
        coGradient.addColorStop(0, `rgba(239, 68, 68, ${0.7 + lightIntensity * 0.2})`);
        coGradient.addColorStop(0.5, `rgba(220, 38, 38, ${0.5 + lightIntensity * 0.15})`);
        coGradient.addColorStop(1, `rgba(185, 28, 28, ${0.3 + lightIntensity * 0.1})`);
        
        ctx.fillStyle = coGradient;
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 4]);
        
        ctx.beginPath();
        this.centroOeste.forEach((coord, index) => {
            const scaledX = coord.x * (this.width / 800);
            const scaledY = coord.y * (this.height / 700);
            const elevation = 5 + Math.sin(this.time * 2) * 2;
            if (index === 0) ctx.moveTo(scaledX, scaledY - elevation);
            else ctx.lineTo(scaledX, scaledY - elevation);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
        
        // Cidades com efeito 3D
        this.cities.forEach(city => {
            const scaledX = city.x * (this.width / 800);
            const scaledY = city.y * (this.height / 700);
            const cityElevation = 8 + Math.sin(this.time * 3 + scaledX * 0.01) * 3;
            
            // Sombra da cidade
            ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
            ctx.beginPath();
            ctx.arc(scaledX + 3, scaledY + 5, city.size + 2, 0, Math.PI * 2);
            ctx.fill();
            
            // Gradiente da cidade
            const cityGradient = ctx.createRadialGradient(
                scaledX - 2, scaledY - 2, 0,
                scaledX, scaledY, city.size
            );
            cityGradient.addColorStop(0, city.color);
            cityGradient.addColorStop(0.7, city.color + 'CC');
            cityGradient.addColorStop(1, city.color + '80');
            
            ctx.fillStyle = cityGradient;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(scaledX, scaledY - cityElevation, city.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Nome com efeito 3D
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 3;
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = 'center';
            ctx.strokeText(city.name, scaledX, scaledY - city.size - cityElevation - 5);
            ctx.fillText(city.name, scaledX, scaledY - city.size - cityElevation - 5);
        });
        
        // Título com efeito 3D pulsante
        const titleScale = this.pulseEffect;
        ctx.save();
        ctx.translate(350 * (this.width / 800), 360 * (this.height / 700));
        ctx.scale(titleScale, titleScale);
        
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.strokeText('CENTRO-OESTE', 0, 0);
        ctx.fillText('CENTRO-OESTE', 0, 0);
        ctx.restore();
    }
    
    drawRivers3D(ctx) {
        Object.values(this.rivers).forEach(river => {
            // Sombra do rio
            ctx.save();
            ctx.globalAlpha = 0.4;
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = river.width + 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            ctx.beginPath();
            river.path.forEach((point, index) => {
                const scaledX = point.x * (this.width / 800) + 4;
                const scaledY = point.y * (this.height / 700) + 6;
                if (index === 0) ctx.moveTo(scaledX, scaledY);
                else ctx.lineTo(scaledX, scaledY);
            });
            ctx.stroke();
            ctx.restore();
            
            // Rio principal com gradiente 3D
            const startPoint = river.path[0];
            const endPoint = river.path[river.path.length - 1];
            const riverGradient = ctx.createLinearGradient(
                startPoint.x * (this.width / 800),
                startPoint.y * (this.height / 700),
                endPoint.x * (this.width / 800),
                endPoint.y * (this.height / 700)
            );
            
            const lightness = this.calculateLighting(
                startPoint.x * (this.width / 800),
                startPoint.y * (this.height / 700),
                10
            );
            
            riverGradient.addColorStop(0, river.color);
            riverGradient.addColorStop(0.3, river.color + 'E6');
            riverGradient.addColorStop(0.7, river.color + 'CC');
            riverGradient.addColorStop(1, river.color + '99');
            
            ctx.strokeStyle = riverGradient;
            ctx.lineWidth = river.width;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            // Efeito de ondulação
            ctx.beginPath();
            river.path.forEach((point, index) => {
                const scaledX = point.x * (this.width / 800);
                const scaledY = point.y * (this.height / 700);
                const wave = Math.sin(this.time * 2 + index * 0.5) * 1.5;
                
                if (index === 0) ctx.moveTo(scaledX, scaledY + wave);
                else ctx.lineTo(scaledX, scaledY + wave);
            });
            ctx.stroke();
            
            // Reflexos na água
            ctx.save();
            ctx.globalAlpha = 0.6;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            
            river.path.forEach((point, index) => {
                if (index % 2 === 0) {
                    const scaledX = point.x * (this.width / 800);
                    const scaledY = point.y * (this.height / 700);
                    const shimmer = Math.sin(this.time * 4 + index) * 2;
                    
                    ctx.beginPath();
                    ctx.arc(scaledX + shimmer, scaledY - 1, 1, 0, Math.PI * 2);
                    ctx.stroke();
                }
            });
            ctx.restore();
            
            // Destino do rio com efeito 3D
            const lastPoint = river.path[river.path.length - 1];
            const scaledLastX = lastPoint.x * (this.width / 800);
            const scaledLastY = lastPoint.y * (this.height / 700);
            const pulse = Math.sin(this.time * 3) * 0.3 + 1;
            
            // Sombra do destino
            ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            ctx.beginPath();
            ctx.arc(scaledLastX + 2, scaledLastY + 3, 8 * pulse, 0, Math.PI * 2);
            ctx.fill();
            
            // Gradiente do destino
            const destGradient = ctx.createRadialGradient(
                scaledLastX - 2, scaledLastY - 2, 0,
                scaledLastX, scaledLastY, 8 * pulse
            );
            destGradient.addColorStop(0, river.color);
            destGradient.addColorStop(0.7, river.color + 'CC');
            destGradient.addColorStop(1, river.color + '80');
            
            ctx.fillStyle = destGradient;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(scaledLastX, scaledLastY, 6 * pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Nome do rio com efeito 3D
            const midPoint = river.path[Math.floor(river.path.length / 2)];
            const scaledMidX = midPoint.x * (this.width / 800);
            const scaledMidY = midPoint.y * (this.height / 700);
            const textWave = Math.sin(this.time * 2) * 2;
            
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 3;
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            ctx.strokeText(river.name, scaledMidX, scaledMidY - 10 + textWave);
            ctx.fillText(river.name, scaledMidX, scaledMidY - 10 + textWave);
        });
    }
    
    drawParticles3D(ctx) {
        this.particles.forEach(particle => {
            const river = this.rivers[particle.river];
            if (!river || !river.path.length) return;
            
            // Calcular posição da partícula ao longo do rio
            const pathIndex = Math.floor(particle.progress * (river.path.length - 1));
            const nextIndex = Math.min(pathIndex + 1, river.path.length - 1);
            
            const currentPoint = river.path[pathIndex];
            const nextPoint = river.path[nextIndex];
            
            if (currentPoint && nextPoint) {
                const localProgress = (particle.progress * (river.path.length - 1)) - pathIndex;
                
                const baseX = currentPoint.x + (nextPoint.x - currentPoint.x) * localProgress;
                const baseY = currentPoint.y + (nextPoint.y - currentPoint.y) * localProgress;
                
                // Adicionar movimento de oscilação natural
                particle.wobble += particle.wobbleSpeed * 0.02;
                const wobbleX = Math.sin(particle.wobble) * 3;
                const wobbleY = Math.cos(particle.wobble * 1.3) * 2;
                
                const x = baseX + wobbleX;
                const y = baseY + wobbleY;
                
                const scaledX = x * (this.width / 800) + this.parallaxX * 0.3;
                const scaledY = y * (this.height / 700) + this.parallaxY * 0.3;
                
                // Altura 3D dinâmica
                const height = particle.height + Math.sin(this.time * 2 + particle.progress * 15) * 5;
                const particleY = scaledY + this.waveOffset * 15 - height;
                
                // Adicionar à trilha
                particle.trail.unshift({ x: scaledX, y: particleY, opacity: particle.opacity });
                if (particle.trail.length > 8) particle.trail.pop();
                
                // Desenhar trilha de movimento
                ctx.save();
                particle.trail.forEach((point, index) => {
                    const trailOpacity = point.opacity * (1 - index / particle.trail.length) * 0.4;
                    const trailSize = particle.size * (1 - index / particle.trail.length * 0.7);
                    
                    ctx.globalAlpha = trailOpacity;
                    ctx.fillStyle = particle.color;
                    ctx.beginPath();
                    ctx.arc(point.x, point.y, trailSize, 0, Math.PI * 2);
                    ctx.fill();
                });
                ctx.restore();
                
                // Sombra volumétrica
                ctx.save();
                ctx.globalAlpha = 0.2;
                const shadowGradient = ctx.createRadialGradient(
                    scaledX + 3, scaledY + 5, 0,
                    scaledX + 3, scaledY + 5, particle.size * 2
                );
                shadowGradient.addColorStop(0, '#000000');
                shadowGradient.addColorStop(1, 'transparent');
                ctx.fillStyle = shadowGradient;
                ctx.beginPath();
                ctx.arc(scaledX + 3, scaledY + 5, particle.size * 1.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                
                // Gradiente 3D com iluminação
                const lightDistance = Math.sqrt(
                    Math.pow(scaledX - this.lightSource.x, 2) + 
                    Math.pow(particleY - this.lightSource.y, 2)
                );
                const lightFactor = Math.max(0.3, Math.min(1, (500 - lightDistance) / 500));
                
                const particleGradient = ctx.createRadialGradient(
                    scaledX - 1, particleY - 1, 0,
                    scaledX, particleY, particle.size * 1.2
                );
                particleGradient.addColorStop(0, `rgba(255, 255, 255, ${lightFactor})`);
                particleGradient.addColorStop(0.3, particle.color);
                particleGradient.addColorStop(1, `rgba(180, 0, 0, ${particle.energy})`);
                
                // Partícula principal com efeito de energia
                ctx.save();
                ctx.globalAlpha = particle.opacity * this.pulseEffect;
                ctx.fillStyle = particleGradient;
                
                // Outer glow
                ctx.shadowColor = particle.color;
                ctx.shadowBlur = particle.size * 2;
                ctx.beginPath();
                ctx.arc(scaledX, particleY, particle.size, 0, Math.PI * 2);
                ctx.fill();
                
                // Inner highlight
                ctx.shadowBlur = 0;
                ctx.fillStyle = `rgba(255, 255, 255, ${lightFactor * 0.8})`;
                ctx.beginPath();
                ctx.arc(scaledX - 0.8, particleY - 0.8, particle.size * 0.4, 0, Math.PI * 2);
                ctx.fill();
                
                // Energy pulse
                if (particle.energy > 1) {
                    ctx.globalAlpha = (particle.energy - 1) * 0.5;
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(scaledX, particleY, particle.size * particle.energy, 0, Math.PI * 2);
                    ctx.stroke();
                }
                
                ctx.restore();
            }
            
            // Atualizar física da partícula
            particle.progress += particle.speed * particle.energy;
            particle.energy = Math.max(0.5, particle.energy - 0.001);
            
            // Reiniciar partícula com nova energia
            if (particle.progress >= 1) {
                particle.progress = 0;
                particle.speed = 0.003 + Math.random() * 0.006;
                particle.energy = 0.8 + Math.random() * 0.6;
                particle.trail = [];
                particle.wobble = Math.random() * Math.PI * 2;
            }
        });
    }
    
    drawOceanWaves(ctx) {
        // Ondas no oceano de fundo
        ctx.save();
        ctx.globalAlpha = 0.2;
        
        for (let i = 0; i < 5; i++) {
            const waveY = this.height * 0.8 + Math.sin(this.time * 0.5 + i) * 20;
            const waveGradient = ctx.createLinearGradient(0, waveY - 10, 0, waveY + 10);
            waveGradient.addColorStop(0, 'transparent');
            waveGradient.addColorStop(0.5, '#ffffff');
            waveGradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = waveGradient;
            ctx.fillRect(0, waveY - 5, this.width, 10);
        }
        ctx.restore();
    }
    
    drawAtmosphere(ctx) {
        // Efeito de atmosfera
        ctx.save();
        ctx.globalAlpha = 0.1;
        
        const atmosphereGradient = ctx.createRadialGradient(
            this.width / 2, this.height / 2, 0,
            this.width / 2, this.height / 2, Math.max(this.width, this.height) / 2
        );
        atmosphereGradient.addColorStop(0, 'transparent');
        atmosphereGradient.addColorStop(0.8, '#87ceeb');
        atmosphereGradient.addColorStop(1, '#ffffff');
        
        ctx.fillStyle = atmosphereGradient;
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.restore();
    }
    
    calculateLighting(x, y, elevation) {
        // Calcular iluminação baseada na posição da luz
        const dx = x - this.lightSource.x;
        const dy = y - this.lightSource.y;
        const dz = elevation - this.lightSource.z;
        
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const lightIntensity = Math.max(0, Math.min(1, (1000 - distance) / 1000));
        
        return lightIntensity;
    }
    
    drawInfo() {
        const ctx = this.canvas.getContext('2d');
        
        // Fundo semi-transparente para a legenda
        const legendWidth = 320;
        const legendHeight = 180;
        const legendX = this.width - legendWidth - 20;
        const legendY = 20;
        
        // Fundo da legenda
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        this.roundRect(legendX, legendY, legendWidth, legendHeight, 12);
        ctx.fill();
        ctx.stroke();
        
        // Título da legenda
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('📊 Legenda Interativa', legendX + 15, legendY + 25);
        
        // Itens da legenda simplificados
        const items = [
            { 
                color: '#10b981', 
                label: 'Brasil', 
                value: 'País',
                icon: '🇧🇷'
            },
            { 
                color: '#ef4444', 
                label: 'Centro-Oeste', 
                value: 'Origem',
                icon: '🎯'
            },
            { 
                color: '#3b82f6', 
                label: 'Rios', 
                value: '4 principais',
                icon: '🌊'
            },
            { 
                color: '#ef4444', 
                label: 'Poluição', 
                value: 'Resíduos',
                icon: '�'
            }
        ];
        
        items.forEach((item, index) => {
            const itemY = legendY + 50 + (index * 25);
            
            // Ícone
            ctx.font = '14px Arial';
            ctx.fillText(item.icon, legendX + 15, itemY);
            
            // Cor indicativa
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.arc(legendX + 40, itemY - 5, 6, 0, Math.PI * 2);
            ctx.fill();
            
            // Label
            ctx.fillStyle = '#ffffff';
            ctx.font = '13px Arial';
            ctx.fillText(item.label, legendX + 55, itemY);
            
            // Valor
            ctx.fillStyle = '#94a3b8';
            ctx.font = '11px Arial';
            ctx.textAlign = 'right';
            ctx.fillText(item.value, legendX + legendWidth - 15, itemY);
            ctx.textAlign = 'left';
        });
        
        // Estatísticas na parte inferior
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(legendX + 15, legendY + 155);
        ctx.lineTo(legendX + legendWidth - 15, legendY + 155);
        ctx.stroke();
        
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px Arial';
        ctx.fillText('� Extensão total: 15.000+ km', legendX + 15, legendY + 170);
        
        // Título principal (canto superior esquerdo)
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 2;
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'left';
        ctx.strokeText('🗺️ Caminho do Lixo', 20, 45);
        ctx.fillText('🗺️ Caminho do Lixo', 20, 45);
        
        ctx.font = '14px Arial';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('Centro-Oeste → Oceano', 20, 65);
    }
    
    roundRect(x, y, width, height, radius) {
        const ctx = this.canvas.getContext('2d');
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }
    
    updateAnimations() {
        const time = Date.now() * 0.001;
        this.time = time;
        
        // Rotação 3D suave e orgânica
        this.rotation.y = Math.sin(time * 0.2) * 0.15 + Math.cos(time * 0.35) * 0.05;
        this.rotation.x = Math.cos(time * 0.18) * 0.08 + Math.sin(time * 0.42) * 0.03;
        this.rotation.z = Math.sin(time * 0.25) * 0.04 + Math.cos(time * 0.38) * 0.02;
        
        // Profundidade dinâmica com múltiplas camadas
        this.depth = 50 + Math.sin(time * 0.3) * 40 + Math.cos(time * 0.5) * 20;
        this.tilt = Math.cos(time * 0.22) * 0.12 + Math.sin(time * 0.33) * 0.05;
        
        // Zoom com respiração natural
        this.zoom = 0.96 + Math.sin(time * 0.28) * 0.04 + Math.cos(time * 0.45) * 0.02;
        
        // Movimento complexo da fonte de luz - órbita 3D
        const lightRadius = 250;
        const lightHeight = 150;
        this.lightSource.x = Math.cos(time * 0.15) * lightRadius;
        this.lightSource.y = Math.sin(time * 0.12) * lightRadius * 0.7;
        this.lightSource.z = lightHeight + Math.sin(time * 0.25) * 100;
        
        // Variação da intensidade da luz
        this.lightIntensity = 0.8 + Math.sin(time * 0.8) * 0.2;
        
        // Efeitos atmosféricos
        this.pulseEffect = 1 + Math.sin(time * 1.5) * 0.12 + Math.cos(time * 2.3) * 0.08;
        this.waveOffset = Math.sin(time * 1.2) * 0.05 + Math.cos(time * 1.8) * 0.03;
        
        // Efeito de paralaxe
        this.parallaxX = Math.sin(time * 0.1) * 10;
        this.parallaxY = Math.cos(time * 0.08) * 8;
        
        // Temperatura de cor da luz
        this.colorTemperature = 0.5 + Math.sin(time * 0.05) * 0.3;
    }
    
    animate() {
        this.updateAnimations();
        this.render();
        requestAnimationFrame(() => this.animate());
    }
}

// Disponibilizar globalmente
window.Map3D = Map3D;