/**
 * ui.js
 * Gerenciamento da interface do usuário
 * Versão simplificada e funcional
 */

class UI {
    constructor() {
        console.log('Inicializando UI...');
        this.isEducationMode = false;
        this.currentTheme = 'dark';
        this.speechSynth = null;
        
        this.init();
    }
    
    init() {
        try {
            this.setupThemeToggle();
            this.setupEducationMode();
            this.setupRiverCards();
            this.setupExploreButtons(); // Nova funcionalidade
            this.setupSpeechSynthesis();
            this.setupScrollAnimations();
            
            console.log('✅ UI inicializada com sucesso!');
            
        } catch (error) {
            console.warn('Erro na UI:', error);
        }
    }
    
    setupThemeToggle() {
        console.log('Configurando toggle de tema...');
        const themeButton = document.getElementById('theme-toggle');
        if (themeButton) {
            themeButton.addEventListener('click', () => {
                console.log('Botão tema clicado!');
                this.toggleTheme();
            });
            console.log('✅ Event listener de tema adicionado');
        } else {
            console.warn('⚠️ Botão theme-toggle não encontrado');
        }
    }
    
    setupEducationMode() {
        console.log('Configurando modo educativo...');
        const eduButton = document.getElementById('education-mode');
        if (eduButton) {
            eduButton.addEventListener('click', () => {
                console.log('Botão educativo clicado!');
                this.toggleEducationMode();
            });
            console.log('✅ Event listener educativo adicionado');
        } else {
            console.warn('⚠️ Botão education-mode não encontrado');
        }
    }
    
    setupRiverCards() {
        const riverCards = document.querySelectorAll('[data-river]');
        
        riverCards.forEach(card => {
            card.addEventListener('click', (e) => {
                this.selectRiverCard(e.currentTarget);
            });
            
            // Hover effects
            card.addEventListener('mouseenter', () => {
                this.highlightRiverCard(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.highlightRiverCard(card, false);
            });
        });
    }
    
    setupSpeechSynthesis() {
        try {
            if ('speechSynthesis' in window) {
                this.speechSynth = window.speechSynthesis;
                console.log('✅ Síntese de fala disponível');
            } else {
                console.warn('⚠️ Síntese de fala não disponível');
            }
        } catch (error) {
            console.warn('Erro na síntese de fala:', error);
        }
    }
    
    setupScrollAnimations() {
        try {
            // Usar GSAP se disponível, senão usar animações CSS simples
            if (typeof gsap !== 'undefined') {
                this.setupGSAPAnimations();
            } else {
                this.setupCSSAnimations();
            }
        } catch (error) {
            console.warn('Erro nas animações:', error);
        }
    }
    
    setupGSAPAnimations() {
        console.log('Configurando animações GSAP...');
        
        // Animar entrada dos cards
        gsap.from('.river-card', {
            duration: 0.8,
            y: 50,
            opacity: 0,
            stagger: 0.2,
            ease: 'power2.out'
        });
        
        // Animar entrada das seções
        gsap.from('.journey-step', {
            duration: 1,
            x: -100,
            opacity: 0,
            stagger: 0.3,
            scrollTrigger: {
                trigger: '.journey-step',
                start: 'top 80%'
            }
        });
    }
    
    setupCSSAnimations() {
        console.log('Configurando animações CSS...');
        
        // Adicionar classes de animação
        const cards = document.querySelectorAll('.river-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = `fadeInUp 0.8s ease-out forwards`;
                card.style.animationDelay = `${index * 0.2}s`;
            }, 100);
        });
    }
    
    toggleTheme() {
        console.log('Alterando tema...');
        const html = document.documentElement;
        const body = document.body;
        
        // Verificar tema atual
        const isDark = html.classList.contains('dark');
        console.log('Tema atual:', isDark ? 'dark' : 'light');
        
        if (isDark) {
            // Mudar para light
            html.classList.remove('dark');
            body.dataset.theme = 'light';
            this.currentTheme = 'light';
        } else {
            // Mudar para dark
            html.classList.add('dark');
            body.dataset.theme = 'dark';
            this.currentTheme = 'dark';
        }
        
        console.log('Novo tema:', this.currentTheme);
        
        // Atualizar ícone do botão
        const themeButton = document.getElementById('theme-toggle');
        if (themeButton) {
            themeButton.innerHTML = this.currentTheme === 'dark' ? '🌙' : '☀️';
        }
        
        // Notificar mudança
        this.showNotification(`Tema alterado para ${this.currentTheme === 'dark' ? 'escuro' : 'claro'}`, 'success');
    }
    
    toggleEducationMode() {
        console.log('Alterando modo educativo...');
        this.isEducationMode = !this.isEducationMode;
        const body = document.body;
        
        if (this.isEducationMode) {
            body.classList.add('education-mode');
            this.startEducationNarration();
            console.log('✅ Modo educativo ATIVADO');
        } else {
            body.classList.remove('education-mode');
            this.stopEducationNarration();
            console.log('✅ Modo educativo DESATIVADO');
        }
        
        // Atualizar botão
        const eduButton = document.getElementById('education-mode');
        if (eduButton) {
            eduButton.classList.toggle('bg-blue-600', !this.isEducationMode);
            eduButton.classList.toggle('bg-red-600', this.isEducationMode);
            eduButton.classList.toggle('hover:bg-blue-700', !this.isEducationMode);
            eduButton.classList.toggle('hover:bg-red-700', this.isEducationMode);
            eduButton.innerHTML = this.isEducationMode ? '🔇 Parar Narração' : '🔊 Modo Educativo';
        }
        
        // Notificar mudança
        this.showNotification(
            this.isEducationMode ? 'Modo educativo ativado' : 'Modo educativo desativado', 
            'success'
        );
    }
    
    startEducationNarration() {
        if (!this.speechSynth) return;
        
        const text = `Bem-vindo ao Caminho do Lixo. 
                     Esta visualização mostra como o lixo da região Centro-Oeste do Brasil 
                     viaja através dos rios até chegar ao oceano. 
                     Clique nos rios para explorar cada caminho.`;
        
        this.speak(text);
    }
    
    stopEducationNarration() {
        if (this.speechSynth) {
            this.speechSynth.cancel();
        }
    }
    
    speak(text) {
        if (!this.speechSynth) return;
        
        // Cancelar qualquer fala anterior
        this.speechSynth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        this.speechSynth.speak(utterance);
    }
    
    selectRiverCard(card) {
        // Remover seleção anterior
        document.querySelectorAll('.river-card').forEach(c => {
            c.classList.remove('selected', 'active');
        });
        
        // Selecionar novo card
        card.classList.add('selected', 'active');
        
        // Obter dados do rio
        const riverId = card.dataset.river;
        const riverName = card.querySelector('h3')?.textContent || riverId;
        
        console.log('Card do rio selecionado:', riverName);
        
        // Narração se modo educativo ativo
        if (this.isEducationMode) {
            const description = card.querySelector('p')?.textContent || '';
            this.speak(`Rio ${riverName}. ${description}`);
        }
        
        // Highlight no mapa
        if (window.app && window.app.map3D) {
            window.app.map3D.highlightRiver(riverId);
        }
        
        // Animar card selecionado
        this.animateSelectedCard(card);
    }
    
    highlightRiverCard(card, highlight) {
        if (highlight) {
            card.style.transform = 'translateY(-5px) scale(1.02)';
            card.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.3)';
        } else if (!card.classList.contains('selected')) {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
        }
    }
    
    animateSelectedCard(card) {
        if (typeof gsap !== 'undefined') {
            gsap.to(card, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out',
                yoyo: true,
                repeat: 1
            });
        } else {
            // Animação CSS alternativa
            card.style.animation = 'pulse 0.6s ease-in-out';
            setTimeout(() => {
                card.style.animation = '';
            }, 600);
        }
    }
    
    updateRiverInfo(riverData) {
        console.log('Atualizando informações do rio:', riverData);
        
        // Encontrar ou criar painel de informações
        let infoPanel = document.getElementById('river-info-panel');
        if (!infoPanel) {
            infoPanel = this.createInfoPanel();
        }
        
        // Atualizar conteúdo
        infoPanel.innerHTML = `
            <h3>${riverData.nome}</h3>
            <div class="info-item">
                <strong>Destino:</strong> ${riverData.destino}
            </div>
            <div class="info-item">
                <strong>Status:</strong> <span class="status-active">Caminho Ativo</span>
            </div>
            <div class="info-item">
                <strong>Impacto:</strong> Alto risco de poluição marinha
            </div>
            <button onclick="this.parentElement.style.display='none'" class="close-btn">×</button>
        `;
        
        infoPanel.style.display = 'block';
        
        // Animar entrada
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(infoPanel, 
                { opacity: 0, x: 50 }, 
                { opacity: 1, x: 0, duration: 0.3 }
            );
        }
    }
    
    createInfoPanel() {
        const panel = document.createElement('div');
        panel.id = 'river-info-panel';
        panel.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(15, 23, 42, 0.95);
            color: white;
            padding: 20px;
            border-radius: 12px;
            min-width: 280px;
            max-width: 400px;
            z-index: 1000;
            border: 1px solid #10b981;
            backdrop-filter: blur(10px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            display: none;
        `;
        
        document.body.appendChild(panel);
        return panel;
    }
    
    // Método para controle externo
    selectRiver(riverId) {
        const card = document.querySelector(`[data-river="${riverId}"]`);
        if (card) {
            this.selectRiverCard(card);
        }
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'error' ? '#dc2626' : '#10b981'};
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            z-index: 9999;
            font-weight: 500;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remover após 3 segundos
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Dados detalhados dos rios
    getRiverData() {
        return {
            araguaia: {
                name: "Rio Araguaia",
                origin: "Serra do Caiapó, Mato Grosso",
                destination: "Rio Tocantins → Oceano Atlântico",
                length: "2.627 km",
                pathway: [
                    "Nasce na Serra do Caiapó, em Mato Grosso",
                    "Forma a divisa entre Mato Grosso e Goiás",
                    "Atravessa a região do Bananal, maior ilha fluvial do mundo",
                    "Recebe poluição do agronegócio do Centro-Oeste",
                    "Passa pelo estado do Tocantins",
                    "Encontra o Rio Tocantins próximo a Marabá (PA)",
                    "Segue pelo Tocantins até a Baía de Marajó",
                    "Deságua no Oceano Atlântico através da foz amazônica"
                ],
                pollution: "Agrotóxicos do agronegócio e desmatamento do cerrado",
                impact: "Pesticidas e sedimentos do Centro-Oeste atravessam o Brasil até o oceano"
            },
            paraguai: {
                name: "Rio Paraguai",
                origin: "Chapada dos Parecis, Mato Grosso",
                destination: "Rio da Prata → Oceano Atlântico",
                length: "2.695 km",
                pathway: [
                    "Nasce na Chapada dos Parecis, em Mato Grosso",
                    "Atravessa o Pantanal, maior planície alagável do mundo",
                    "Recebe águas de diversos afluentes pantaneiros",
                    "Passa por Corumbá e entra no Paraguai",
                    "Atravessa o território paraguaio",
                    "Encontra o Rio Paraná formando o Rio da Prata",
                    "Deságua no Oceano Atlântico entre Argentina e Uruguai"
                ],
                pollution: "Poluição agrícola do agronegócio e mineração em MT",
                impact: "Pesticidas e sedimentos afetam todo o ecossistema pantaneiro até o oceano"
            },
            tocantins: {
                name: "Rio Tocantins",
                origin: "Serra Dourada, Goiás",
                destination: "Oceano Atlântico (Foz do Amazonas)",
                length: "2.450 km",
                pathway: [
                    "Nasce na Serra Dourada, em Goiás",
                    "Atravessa o cerrado brasileiro",
                    "Passa por importantes cidades como Palmas (TO)",
                    "Recebe as águas do Rio Araguaia",
                    "Forma o complexo Tocantins-Araguaia",
                    "Passa pela Usina Hidrelétrica de Tucuruí",
                    "Deságua na Baía de Marajó, no Oceano Atlântico"
                ],
                pollution: "Poluição do agronegócio e expansão urbana no cerrado",
                impact: "Agrotóxicos e desmatamento levam sedimentos até a foz amazônica"
            },
            "sao-francisco": {
                name: "Rio São Francisco",
                origin: "Serra da Canastra, Minas Gerais",
                destination: "Oceano Atlântico (entre AL e SE)",
                length: "2.914 km",
                pathway: [
                    "Nasce na Serra da Canastra, em Minas Gerais",
                    "Atravessa o sertão de MG, BA, PE, AL e SE",
                    "Passa por importantes cidades como Petrolina e Juazeiro",
                    "Forma a divisa natural entre vários estados",
                    "Desce as cachoeiras de Paulo Afonso",
                    "Forma o Baixo São Francisco",
                    "Deságua no Oceano Atlântico entre Alagoas e Sergipe"
                ],
                pollution: "Poluição industrial, agrícola e urbana ao longo de seu curso",
                impact: "Metais pesados e agrotóxicos percorrem 2.914 km até o oceano"
            },
            parana: {
                name: "Rio Paraná",
                origin: "Confluência dos rios Grande e Paranaíba (MG/GO)",
                destination: "Rio da Prata → Oceano Atlântico",
                length: "4.880 km",
                pathway: [
                    "Forma-se na confluência dos rios Grande e Paranaíba",
                    "Atravessa o sul de Minas Gerais e Goiás",
                    "Entra em Mato Grosso do Sul recebendo diversos afluentes",
                    "Recebe poluição do agronegócio do Centro-Oeste",
                    "Forma a fronteira entre Brasil, Paraguai e Argentina",
                    "Passa pelas Cataratas do Iguaçu",
                    "Encontra o Rio Paraguai formando o Rio da Prata",
                    "Deságua no Oceano Atlântico entre Argentina e Uruguai"
                ],
                pollution: "Agrotóxicos intensivos do agronegócio e poluição industrial",
                impact: "Maior rio da Bacia do Prata, carrega poluição do Centro-Oeste por milhares de km até o oceano"
            }
        };
    }

    // Configurar botões de explorar
    setupExploreButtons() {
        console.log('Configurando botões explorar...');
        
        document.addEventListener('click', (e) => {
            if (e.target.closest('.explore-btn')) {
                e.preventDefault();
                const riverCard = e.target.closest('.river-card');
                const riverId = riverCard.dataset.river;
                this.showRiverDetails(riverId);
            }
            
            if (e.target.id === 'close-details') {
                this.hideRiverDetails();
            }
        });
    }

    showRiverDetails(riverId) {
        console.log('Mostrando detalhes do rio:', riverId);
        
        const riverData = this.getRiverData();
        const river = riverData[riverId];
        
        if (!river) {
            console.error('Rio não encontrado:', riverId);
            this.showNotification('Rio não encontrado!', 'error');
            return;
        }
        
        // Atualizar título
        const titleElement = document.getElementById('river-title');
        if (titleElement) {
            titleElement.textContent = river.name;
        }
        
        // Criar conteúdo detalhado
        const content = document.getElementById('river-content');
        if (content) {
            content.innerHTML = `
                <div class="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-4">📍 Informações Básicas</h3>
                        <div class="space-y-3 text-slate-600 dark:text-slate-400">
                            <p><strong>Origem:</strong> ${river.origin}</p>
                            <p><strong>Destino:</strong> ${river.destination}</p>
                            <p><strong>Extensão:</strong> ${river.length}</p>
                            <p><strong>Tipo de Poluição:</strong> ${river.pollution}</p>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-4">🌊 Impacto Ambiental</h3>
                        <p class="text-slate-600 dark:text-slate-400">${river.impact}</p>
                    </div>
                </div>
                
                <div class="mt-8">
                    <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-4">🛤️ Caminho até o Oceano</h3>
                    <div class="space-y-3">
                        ${river.pathway.map((step, index) => `
                            <div class="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                                <div class="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                    ${index + 1}
                                </div>
                                <p class="text-slate-700 dark:text-slate-300">${step}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="mt-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <h4 class="font-bold text-red-800 dark:text-red-400 mb-2">⚠️ Alerta Ambiental</h4>
                    <p class="text-red-700 dark:text-red-300 text-sm">
                        O lixo jogado nas cidades do Centro-Oeste pode percorrer milhares de quilômetros através deste rio até chegar ao oceano, 
                        afetando ecossistemas aquáticos, comunidades ribeirinhas e a vida marinha.
                    </p>
                </div>
            `;
        }
        
        // Mostrar seção de detalhes
        const detailsSection = document.getElementById('river-details');
        if (detailsSection) {
            detailsSection.classList.remove('hidden');
            
            // Scroll suave para a seção
            setTimeout(() => {
                detailsSection.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
        
        this.showNotification(`Explorando ${river.name}`, 'success');
    }

    hideRiverDetails() {
        const detailsSection = document.getElementById('river-details');
        if (detailsSection) {
            detailsSection.classList.add('hidden');
        }
    }
}