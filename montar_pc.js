// ================================
// BANCO DE DADOS DE PRODUTOS PARA MONTAR PC
// ================================
const produtosMontarPC = {
    // PROCESSADORES (6 produtos)
    ryzen5600: {
        nome: "Ryzen 5 5600",
        imagem: "assets/Ryzen_55600.jpg",
        preco: "R$ 799,00",
        categoria: "processador"
    },
    intel12400f: {
        nome: "Intel Core i5-12400F",
        imagem: "assets/Intel5_12400F.jpg",
        preco: "R$ 999,00",
        categoria: "processador"
    },
    ryzen5800x3d: {
        nome: "Ryzen 7 5800X3D",
        imagem: "assets/Ryzen_75800X3D.jpg",
        preco: "R$ 1.799,00",
        categoria: "processador"
    },
    intel13900k: {
        nome: "Intel Core i9-13900K",
        imagem: "assets/Intel_i913900K.jpg",
        preco: "R$ 3.199,00",
        categoria: "processador"
    },
    ryzen4100: {
        nome: "Ryzen 3 4100",
        imagem: "assets/Ryzen3_4100.jpg",
        preco: "R$ 349,00",
        categoria: "processador"
    },
    intel13700f: {
        nome: "Intel Core i7-13700F",
        imagem: "assets/Intel_i713700F.jpg",
        preco: "R$ 2.199,00",
        categoria: "processador"
    },

    // PLACAS-MÃE (6 produtos)
    b550m_aorus: {
        nome: "Gigabyte B550M Aorus Elite",
        imagem: "assets/Gigabyte B550M Aorus Elite.jpg",
        preco: "R$ 749,00",
        categoria: "placaMae"
    },
    asus_x570_prime: {
        nome: "ASUS X570 Prime",
        imagem: "assets/ASUS X570 Prime.jpg",
        preco: "R$ 1.299,00",
        categoria: "placaMae"
    },
    msi_b460m: {
        nome: "MSI B460M PRO-VDH WiFi",
        imagem: "assets/MSI B460M PRO-VDH WiFi.jpg",
        preco: "R$ 599,00",
        categoria: "placaMae"
    },
    b660m_ds3h: {
        nome: "Gigabyte B660M DS3H",
        imagem: "assets/Gigabyte B660M DS3H DDR4.jpeg",
        preco: "R$ 899,00",
        categoria: "placaMae"
    },
    asus_a320m: {
        nome: "ASUS Prime A320M-K",
        imagem: "assets/ASUS Prime A320M-K.jpg",
        preco: "R$ 349,00",
        categoria: "placaMae"
    },
    msi_z690a: {
        nome: "MSI PRO Z690-A DDR4",
        imagem: "assets/MSI PRO Z690-A DDR4.jpg",
        preco: "R$ 1.099,00",
        categoria: "placaMae"
    },

    // PLACAS DE VÍDEO (6 produtos)
    rtx3060: {
        nome: "GeForce RTX 3060 12GB",
        imagem: "assets/GeForce_RTX3060_12GB.jpg",
        preco: "R$ 1.999,00",
        categoria: "placaVideo"
    },
    rx6600_gpu: {
        nome: "AMD Radeon RX 6600 8GB",
        imagem: "assets/AMD Radeon RX 6600 8GB.jpg",
        preco: "R$ 1.499,00",
        categoria: "placaVideo"
    },
    gtx1650: {
        nome: "GeForce GTX 1650 4GB",
        imagem: "assets/GeForce GTX 1650 4GB.jpg",
        preco: "R$ 899,00",
        categoria: "placaVideo"
    },
    rtx4060: {
        nome: "GeForce RTX 4060 8GB",
        imagem: "assets/GeForce RTX 4060 8GB.jpg",
        preco: "R$ 2.199,00",
        categoria: "placaVideo"
    },
    rx6700xt: {
        nome: "AMD Radeon RX 6700 XT",
        imagem: "assets/AMD Radeon RX 6700 XT.jpeg",
        preco: "R$ 2.499,00",
        categoria: "placaVideo"
    },
    rtx3050: {
        nome: "GeForce RTX 3050 8GB",
        imagem: "assets/GeForce RTX 3050 8GB2.jpg",
        preco: "R$ 1.399,00",
        categoria: "placaVideo"
    },

    // MEMÓRIA RAM (6 produtos)
    ram_16gb_ddr4: {
        nome: "Corsair Vengeance 16GB",
        imagem: "img/ram1.jpeg",
        preco: "R$ 249,00",
        categoria: "memoriaRam"
    },
    ram_32gb_ddr4: {
        nome: "G.Skill Trident Z 32GB DDR4",
        imagem: "img/ram2.jpeg",
        preco: "R$ 449,00",
        categoria: "memoriaRam"
    },
    ram_8gb_ddr4: {
        nome: "Kingston Fury 8GB DDR4",
        imagem: "img/ram3.jpeg",
        preco: "R$ 129,00",
        categoria: "memoriaRam"
    },
    ram_16gb_ddr5: {
        nome: "Corsair Dominator 16GB DDR5",
        imagem: "img/ram1.jpeg",
        preco: "R$ 399,00",
        categoria: "memoriaRam"
    },
    ram_32gb_ddr5: {
        nome: "G.Skill Flare X 32GB DDR5",
        imagem: "img/ram2.jpeg",
        preco: "R$ 699,00",
        categoria: "memoriaRam"
    },
    ram_64gb_ddr5: {
        nome: "Kingston Fury 64GB DDR5",
        imagem: "img/ram3.jpeg",
        preco: "R$ 1.299,00",
        categoria: "memoriaRam"
    },

    // SSD (6 produtos)
    ssd_500gb: {
        nome: "Kingston A2000 500GB",
        imagem: "img/ssd1.jpeg",
        preco: "R$ 199,00",
        categoria: "ssd"
    },
    ssd_1tb: {
        nome: "Samsung 980 Pro 1TB",
        imagem: "img/ssd2.jpeg",
        preco: "R$ 449,00",
        categoria: "ssd"
    },
    ssd_2tb: {
        nome: "WD Black SN850X 2TB",
        imagem: "img/ssd3.jpeg",
        preco: "R$ 799,00",
        categoria: "ssd"
    },
    ssd_250gb: {
        nome: "Crucial P3 250GB",
        imagem: "img/ssd2.jpeg",
        preco: "R$ 99,00",
        categoria: "ssd"
    },
    ssd_4tb: {
        nome: "Samsung 980 Pro 4TB",
        imagem: "img/ssd3.jpeg",
        preco: "R$ 1.599,00",
        categoria: "ssd"
    },
    ssd_nvme_1tb: {
        nome: "Kingston KC3000 1TB",
        imagem: "img/ssd1.jpeg",
        preco: "R$ 399,00",
        categoria: "ssd"
    },

    // HD (6 produtos)
    hd_1tb: {
        nome: "Seagate Barracuda 1TB",
        imagem: "img/hd1.jpeg",
        preco: "R$ 249,00",
        categoria: "hd"
    },
    hd_2tb: {
        nome: "WD Blue 2TB",
        imagem: "img/hd2.jpeg",
        preco: "R$ 399,00",
        categoria: "hd"
    },
    hd_4tb: {
        nome: "Seagate IronWolf 4TB",
        imagem: "img/hd3.jpeg",
        preco: "R$ 749,00",
        categoria: "hd"
    },
    hd_500gb: {
        nome: "WD Green 500GB",
        imagem: "img/hd1.jpeg",
        preco: "R$ 149,00",
        categoria: "hd"
    },
    hd_6tb: {
        nome: "Seagate SkyHawk 6TB",
        imagem: "img/hd2.jpeg",
        preco: "R$ 1.099,00",
        categoria: "hd"
    },
    hd_8tb: {
        nome: "WD Red Pro 8TB",
        imagem: "img/hd3.jpeg",
        preco: "R$ 1.399,00",
        categoria: "hd"
    },

    // COOLER (6 produtos)
    cooler_stock: {
        nome: "Cooler Stock AMD/Intel",
        imagem: "img/cooler1.jpeg",
        preco: "R$ 0,00",
        categoria: "cooler"
    },
    cooler_noctua: {
        nome: "Noctua NH-D15",
        imagem: "img/cooler2.jpeg",
        preco: "R$ 399,00",
        categoria: "cooler"
    },
    cooler_be_quiet: {
        nome: "be quiet! Dark Rock Pro 4",
        imagem: "img/cooler3.jpeg",
        preco: "R$ 349,00",
        categoria: "cooler"
    },
    cooler_corsair_liquid: {
        nome: "Corsair H150i Elite",
        imagem: "img/cooler1.jpeg",
        preco: "R$ 649,00",
        categoria: "cooler"
    },
    cooler_deepcool: {
        nome: "Deepcool AS500 Plus",
        imagem: "img/cooler2.jpeg",
        preco: "R$ 249,00",
        categoria: "cooler"
    },
    cooler_thermaltake: {
        nome: "Thermaltake TH240 AIO",
        imagem: "img/cooler3.jpeg",
        preco: "R$ 399,00",
        categoria: "cooler"
    },

    // FONTE (6 produtos)
    fonte_500w: {
        nome: "Corsair CV 500W",
        imagem: "img/fonte1.jpeg",
        preco: "R$ 249,00",
        categoria: "fonte"
    },
    fonte_650w: {
        nome: "EVGA 650W 80+ Bronze",
        imagem: "img/fonte2.jpeg",
        preco: "R$ 349,00",
        categoria: "fonte"
    },
    fonte_750w: {
        nome: "Seasonic M12II 750W",
        imagem: "img/fonte3.jpeg",
        preco: "R$ 449,00",
        categoria: "fonte"
    },
    fonte_850w: {
        nome: "Corsair RM850x 850W",
        imagem: "img/fonte2.jpeg",
        preco: "R$ 649,00",
        categoria: "fonte"
    },
    fonte_1000w: {
        nome: "EVGA Supernova 1000W",
        imagem: "img/fonte3.jpeg",
        preco: "R$ 899,00",
        categoria: "fonte"
    },
    fonte_600w: {
        nome: "Thermaltake Toughpower 600W",
        imagem: "img/fonte1.jpeg",
        preco: "R$ 299,00",
        categoria: "fonte"
    },

    // GABINETE (6 produtos)
    gabinete_corsair: {
        nome: "Corsair 275R Airflow",
        imagem: "img/gabinete1.jpeg",
        preco: "R$ 349,00",
        categoria: "gabinete"
    },
    gabinete_nzxt: {
        nome: "NZXT H510 Flow",
        imagem: "img/gabinete2.jpeg",
        preco: "R$ 399,00",
        categoria: "gabinete"
    },
    gabinete_phanteks: {
        nome: "Phanteks Eclipse P400A",
        imagem: "img/gabinete3.jpeg",
        preco: "R$ 429,00",
        categoria: "gabinete"
    },
    gabinete_lian_li: {
        nome: "Lian Li Lancool 205M",
        imagem: "img/gabinete1.jpeg",
        preco: "R$ 249,00",
        categoria: "gabinete"
    },
    gabinete_thermaltake: {
        nome: "Thermaltake Core V21",
        imagem: "img/gabinete3.jpeg",
        preco: "R$ 299,00",
        categoria: "gabinete"
    },
    gabinete_be_quiet: {
        nome: "be quiet! Pure Base 500DX",
        imagem: "img/gabinete2.jpeg",
        preco: "R$ 449,00",
        categoria: "gabinete"
    }
};

// ================================
// SISTEMA DE MONTAGEM DE PC
// ================================

// Objeto para armazenar a montagem atual
let montagemAtual = {
    processador: null,
    placaMae: null,
    placaVideo: null,
    memoriaRam: null,
    ssd: null,
    hd: null,
    cooler: null,
    fonte: null,
    gabinete: null
};

// Função para inicializar a página
function inicializarMontagemPC() {
    carregarComponentes();
    atualizarResumo();
    configurarEventos();

    // Verificar se há uma montagem salva
    const montagemSalva = localStorage.getItem('montagemPC');
    if (montagemSalva) {
        montagemAtual = JSON.parse(montagemSalva);
        atualizarSelecoes();
        atualizarResumo();
    }
}

// Função para carregar os componentes na página
function carregarComponentes() {
    const categorias = [
        { id: 'processador', nome: 'processador', gridId: 'processadores-grid' },
        { id: 'placaMae', nome: 'placaMae', gridId: 'placas-mae-grid' },
        { id: 'placaVideo', nome: 'placaVideo', gridId: 'placas-video-grid' },
        { id: 'memoriaRam', nome: 'memoriaRam', gridId: 'memoria-ram-grid' },
        { id: 'ssd', nome: 'ssd', gridId: 'ssd-grid' },
        { id: 'hd', nome: 'hd', gridId: 'hd-grid' },
        { id: 'cooler', nome: 'cooler', gridId: 'cooler-grid' },
        { id: 'fonte', nome: 'fonte', gridId: 'fonte-grid' },
        { id: 'gabinete', nome: 'gabinete', gridId: 'gabinete-grid' }
    ];

    categorias.forEach(cat => {
        const produtos = Object.entries(produtosMontarPC).filter(([id, produto]) =>
            produto.categoria === cat.nome
        );

        const grid = document.getElementById(cat.gridId);
        if (grid) {
            grid.innerHTML = '';
            produtos.forEach(([id, produto]) => {
                const card = criarCardComponente(id, produto, cat.nome);
                grid.appendChild(card);
            });

            // Inicializar Splide se houver dados
            if (produtos.length > 0) {
                inicializarSplide(cat.gridId);
            }
        }
    });
}

// Função para criar um card de componente
function criarCardComponente(id, produto, tipo) {
    const card = document.createElement('div');
    card.className = 'component-card splide__slide';
    card.dataset.id = id;
    card.dataset.tipo = tipo;

    card.innerHTML = `
        <div class="card-inner">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <div class="price">${produto.preco}</div>
        </div>
    `;

    card.addEventListener('click', () => {
        selecionarComponente(id, produto, tipo);
    });

    return card;
}

// Função para inicializar Splide em uma categoria
function inicializarSplide(gridId) {
    const grid = document.getElementById(gridId);
    const carouselId = gridId.replace('-grid', '-carousel');
    const carousel = document.getElementById(carouselId);

    if (carousel && carousel.querySelector('.splide__track')) {
        try {
            new Splide(`#${carouselId}`, {
                type: 'slide',
                perPage: 2,
                perMove: 1,
                gap: '1.5rem',
                pagination: false,
                loop: true,
                breakpoints: {
                    991: { perPage: 1, gap: '1rem' }
                }
            }).mount();
        } catch (e) {
            console.log('Splide já inicializado ou erro:', e);
        }
    }
}

// Função para selecionar um componente
function selecionarComponente(id, produto, tipo) {
    // Desselecionar card anterior do mesmo tipo
    const cards = document.querySelectorAll(`.component-card[data-tipo="${tipo}"]`);
    cards.forEach(card => card.classList.remove('selected'));

    // Selecionar novo card
    const cardSelecionado = document.querySelector(`.component-card[data-id="${id}"]`);
    if (cardSelecionado) {
        cardSelecionado.classList.add('selected');
    }

    // Atualizar montagem atual
    montagemAtual[tipo] = {
        id: id,
        nome: produto.nome,
        preco: produto.preco,
        precoNumerico: extrairPrecoNumerico(produto.preco)
    };

    // Atualizar resumo
    atualizarResumo();
    
    // Atualizar montagem no localStorage temporariamente (visual)
    localStorage.setItem('montagemPC', JSON.stringify(montagemAtual));
}

// Função para extrair o valor numérico do preço
function extrairPrecoNumerico(precoString) {
    // Remove "R$", pontos e vírgulas, converte para número
    const precoLimpo = precoString.replace('R$', '').replace(/\./g, '').replace(',', '.').trim();
    return parseFloat(precoLimpo);
}

// Função para atualizar o resumo da montagem
function atualizarResumo() {
    const categorias = [
        { id: 'processador', label: 'Processador', summaryId: 'summary-processador', defaultText: 'Não selecionado' },
        { id: 'placaMae', label: 'Placa-mãe', summaryId: 'summary-placa-mae', defaultText: 'Não selecionada' },
        { id: 'placaVideo', label: 'Placa de Vídeo', summaryId: 'summary-placa-video', defaultText: 'Não selecionada' },
        { id: 'memoriaRam', label: 'Memória RAM', summaryId: 'summary-memoria-ram', defaultText: 'Não selecionada' },
        { id: 'ssd', label: 'SSD', summaryId: 'summary-ssd', defaultText: 'Não selecionado' },
        { id: 'hd', label: 'HD', summaryId: 'summary-hd', defaultText: 'Não selecionado' },
        { id: 'cooler', label: 'Cooler', summaryId: 'summary-cooler', defaultText: 'Não selecionado' },
        { id: 'fonte', label: 'Fonte', summaryId: 'summary-fonte', defaultText: 'Não selecionada' },
        { id: 'gabinete', label: 'Gabinete', summaryId: 'summary-gabinete', defaultText: 'Não selecionado' }
    ];

    let total = 0;

    categorias.forEach(cat => {
        const summary = document.getElementById(cat.summaryId);
        if (summary) {
            if (montagemAtual[cat.id]) {
                summary.querySelector('.summary-value').textContent = montagemAtual[cat.id].nome;
                total += montagemAtual[cat.id].precoNumerico;
            } else {
                summary.querySelector('.summary-value').textContent = cat.defaultText;
            }
        }
    });

    document.getElementById('total-preco').textContent = formatarPreco(total);
}

// Função para formatar preço no formato brasileiro
function formatarPreco(valor) {
    return 'R$ ' + valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Função para atualizar as seleções visuais
function atualizarSelecoes() {
    const categorias = ['processador', 'placaMae', 'placaVideo', 'memoriaRam', 'ssd', 'hd', 'cooler', 'fonte', 'gabinete'];

    categorias.forEach(cat => {
        if (montagemAtual[cat]) {
            const card = document.querySelector(`.component-card[data-id="${montagemAtual[cat].id}"]`);
            if (card) card.classList.add('selected');
        }
    });
}

// Função para salvar a montagem no localStorage
function salvarMontagem() {
    const user = JSON.parse(localStorage.getItem('pcbuilder_currentUser') || 'null');
    if (!user) {
        mostrarMensagem('Você precisa estar logado para salvar uma montagem.', 'warning');
        return false;
    }

    // Cria chave única para identificar a montagem
    const componentesStr = JSON.stringify({
        processador: montagemAtual.processador?.nome,
        placaMae: montagemAtual.placaMae?.nome,
        placaVideo: montagemAtual.placaVideo?.nome,
        memoriaRam: montagemAtual.memoriaRam?.nome,
        ssd: montagemAtual.ssd?.nome,
        hd: montagemAtual.hd?.nome,
        cooler: montagemAtual.cooler?.nome,
        fonte: montagemAtual.fonte?.nome,
        gabinete: montagemAtual.gabinete?.nome
    });

    // Recupera PCs montados do usuário
    const chave = `pcs_montados_${user.email}`;
    const pcs = JSON.parse(localStorage.getItem(chave) || '[]');

    // Verifica se já existe um PC com exatamente os mesmos componentes
    for (let pc of pcs) {
        const pcStr = JSON.stringify({
            processador: pc.processador,
            placaMae: pc.placaMae,
            placaVideo: pc.placaVideo,
            memoriaRam: pc.memoriaRam,
            ssd: pc.ssd,
            hd: pc.hd,
            cooler: pc.cooler,
            fonte: pc.fonte,
            gabinete: pc.gabinete
        });

        if (pcStr === componentesStr) {
            mostrarMensagem('⚠️ Você já montou este exato PC antes! Montagem não salva.', 'warning');
            return false;
        }
    }

    // Calcula preço total
    // Garantir que a montagem está completa antes de salvar
    const categoriasParaVerificar = ['processador','placaMae','placaVideo','memoriaRam','ssd','hd','cooler','fonte','gabinete'];
    const faltando = categoriasParaVerificar.some(cat => !montagemAtual[cat]);
    if (faltando) {
        mostrarMensagem('Por favor, selecione todos os componentes antes de salvar.', 'warning');
        return false;
    }

    const precoTotal = (
        (montagemAtual.processador?.precoNumerico || 0) +
        (montagemAtual.placaMae?.precoNumerico || 0) +
        (montagemAtual.placaVideo?.precoNumerico || 0) +
        (montagemAtual.memoriaRam?.precoNumerico || 0) +
        (montagemAtual.ssd?.precoNumerico || 0) +
        (montagemAtual.hd?.precoNumerico || 0) +
        (montagemAtual.cooler?.precoNumerico || 0) +
        (montagemAtual.fonte?.precoNumerico || 0) +
        (montagemAtual.gabinete?.precoNumerico || 0)
    );

    // Cria objeto do PC montado
    const pcMontado = {
        processador: montagemAtual.processador?.nome || '—',
        placaMae: montagemAtual.placaMae?.nome || '—',
        placaVideo: montagemAtual.placaVideo?.nome || '—',
        memoriaRam: montagemAtual.memoriaRam?.nome || '—',
        ssd: montagemAtual.ssd?.nome || '—',
        hd: montagemAtual.hd?.nome || '—',
        cooler: montagemAtual.cooler?.nome || '—',
        fonte: montagemAtual.fonte?.nome || '—',
        gabinete: montagemAtual.gabinete?.nome || '—',
        precoTotal: `R$ ${precoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
    };

    // Salva na lista de PCs montados
    pcs.push(pcMontado);
    localStorage.setItem(chave, JSON.stringify(pcs));

    // Salva também na montagem atual (para visualização temporária)
    localStorage.setItem('montagemPC', JSON.stringify(montagemAtual));

    return true;
}

// Função para limpar a montagem
function limparMontagem() {
    montagemAtual = {
        processador: null,
        placaMae: null,
        placaVideo: null,
        memoriaRam: null,
        ssd: null,
        hd: null,
        cooler: null,
        fonte: null,
        gabinete: null
    };

    // Limpar seleções visuais
    const cards = document.querySelectorAll('.component-card');
    cards.forEach(card => card.classList.remove('selected'));

    // Atualizar resumo
    atualizarResumo();

    // Remover do localStorage
    localStorage.removeItem('montagemPC');

    // Feedback visual
    mostrarMensagem('Montagem limpa com sucesso!', 'success');
}

// Função para mostrar mensagens de feedback
function mostrarMensagem(mensagem, tipo = 'info') {
    // Criar elemento de mensagem
    const mensagemEl = document.createElement('div');
    mensagemEl.className = `alert alert-${tipo} alert-dismissible fade show position-fixed`;
    mensagemEl.style.top = '100px';
    mensagemEl.style.right = '20px';
    mensagemEl.style.zIndex = '1050';
    mensagemEl.style.minWidth = '300px';
    mensagemEl.innerHTML = `
        ${mensagem}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(mensagemEl);

    // Remover automaticamente após 3 segundos
    setTimeout(() => {
        if (mensagemEl.parentNode) {
            mensagemEl.remove();
        }
    }, 3000);
}

// Função para configurar eventos
function configurarEventos() {
    // Botão salvar montagem
    document.getElementById('btn-salvar-montagem').addEventListener('click', () => {
        const todasAsCategorias = [montagemAtual.processador, montagemAtual.placaMae, montagemAtual.placaVideo,
            montagemAtual.memoriaRam, montagemAtual.ssd, montagemAtual.hd, montagemAtual.cooler,
            montagemAtual.fonte, montagemAtual.gabinete];

        if (todasAsCategorias.some(cat => !cat)) {
            mostrarMensagem('Por favor, selecione todos os componentes antes de salvar.', 'warning');
            return;
        }

        if (salvarMontagem()) {
            mostrarMensagem('✅ Montagem salva com sucesso!', 'success');
        }
    });

    // Botão limpar montagem
    document.getElementById('btn-limpar-montagem').addEventListener('click', () => {
        if (confirm('Tem certeza que deseja limpar sua montagem atual?')) {
            limparMontagem();
        }
    });
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', inicializarMontagemPC);
