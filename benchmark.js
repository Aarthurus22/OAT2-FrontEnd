// Dados de exemplo para CPUs e GPUs
const cpus = [
  {
    nome: "Ryzen 5 5600",
    img: "assets/Ryzen_55600.jpg",
    icon: "assets/CPU_B.png",
    desc: "6 núcleos, 12 threads, 3.5 GHz até 4.6 GHz, Zen 3. Lançamento: 2022.",
    fullDesc: "O Ryzen 5 5600 oferece um excelente equilíbrio entre desempenho e preço, sendo ideal para gamers e criadores de conteúdo iniciantes. Com arquitetura Zen 3, garante bom desempenho em jogos modernos e aplicações de multimídia. Consumo moderado de energia (65W TDP) torna-o uma escolha eficiente para sistemas responsáveis. Funciona bem em placas-mãe AM4 mais antigas, facilitando upgrades. Preço acessível o torna uma opção competitiva no mercado de processadores de entrada.",
    precoMedio: "R$ 699",
    velocidade: 78,
    media: 82,
    overclock: 95,
    custo: 75,
    fps: {
      "League of Legends": "180 FPS",
      "CS 2": "220 FPS",
      "PUBG": "145 FPS",
      "Overwatch": "160 FPS",
      
    }
  },
  {
    nome: "Ryzen 7 5800X3D",
    img: "assets/Ryzen_75800X3D.jpg",
    icon: "assets/CPU_B.png",
    desc: "8 núcleos, 16 threads, 3.4 GHz até 4.5 GHz, Zen 3 com 3D V-Cache. Lançamento: 2022.",
    fullDesc: "O Ryzen 7 5800X3D é a escolha suprema para gamers que buscam máximo desempenho em 1440p e 4K. A tecnologia 3D V-Cache aumenta significativamente o cache L3, oferecendo vantagens substanciais em cache hit rate. Desempenho superior em games competitivos e aplicações de IA. Com 8 núcleos e 16 threads, mantém excelente produtividade para criadores. TDP de 105W permite uso com coolers de alto desempenho. Representa o pico de performance da geração Zen 3, validando seu investimento premium.",
    precoMedio: "R$ 1799",
    velocidade: 92,
    media: 95,
    overclock: 112,
    custo: 72,
    fps: {
      "League of Legends": "220 FPS",
      "CS 2": "280 FPS",
      "PUBG": "180 FPS",
      "Overwatch": "200 FPS",
      
    }
  },
  {
    nome: "Ryzen 9 7950X",
    img: "assets/Ryzen_97950X.jpg",
    icon: "assets/CPU_B.png",
    desc: "16 núcleos, 32 threads, 4.5 GHz até 5.7 GHz, Zen 4. Lançamento: 2022.",
    fullDesc: "O Ryzen 9 7950X é um processador de ponta, projetado para entusiastas e profissionais que demandam máximo desempenho em todas as aplicações. Com 16 núcleos e 32 threads, oferece multithreading excepcional para renderização, edição de vídeo e simulações complexas. Arquitetura Zen 4 melhorada reduz latência e aumenta IPC em relação à geração anterior. Frequências até 5.7 GHz garantem desempenho impressionante mesmo em single-thread. Suporte a AM5 garante viabilidade futura com gerações posteriores de processadores, consolidando o investimento.",
    precoMedio: "R$ 6499",
    velocidade: 98,
    media: 99,
    overclock: 120,
    custo: 68,
    fps: {
      "League of Legends": "280 FPS",
      "CS 2": "320 FPS",
      "PUBG": "220 FPS",
      "Overwatch": "250 FPS",
      
    }
  },
  {
    nome: "Intel Core i3-12100F",
    img: "assets/Intel_i312100F.jpg",
    icon: "assets/Intel_Icon.png",
    desc: "4 núcleos, 8 threads, 3.3 GHz até 4.3 GHz, Alder Lake. Lançamento: 2022.",
    fullDesc: "O Intel Core i3-12100F é a porta de entrada ideal para construir um PC gamer orçamentário. Com 4 núcleos e 8 threads da arquitetura Alder Lake, oferece competitividade em jogos menos exigentes e aplicações leves. Frequência base modesta mas com boost até 4.3 GHz para tarefas intensivas. Consumo reduzido (60W TDP) permite usar coolers simples e economizar energia. Integração gráfica removida (F) reduz custo, sendo necessária uma placa de vídeo discreta. Ideal para quem está começando no mundo dos PCs gamers com orçamento limitado.",
    precoMedio: "R$ 499",
    velocidade: 65,
    media: 70,
    overclock: 82,
    custo: 85,
    fps: {
      "League of Legends": "150 FPS",
      "CS 2": "180 FPS",
      "PUBG": "110 FPS",
      "Overwatch": "130 FPS",
      
    }
  },
  {
    nome: "Intel Core i7-13700F",
    img: "assets/Intel_i713700F.jpg",
    icon: "assets/Intel_Icon.png",
    desc: "16 núcleos, 24 threads, 3.4 GHz até 5.4 GHz, Raptor Lake. Lançamento: 2023.",
    fullDesc: "O Intel Core i7-13700F representa excelente custo-benefício para profissionais e gamers sérios. Com 16 núcleos (8 P-cores + 8 E-cores) e 24 threads, equilibra performance multitarefa com gaming competitivo. Arquitetura Raptor Lake oferece melhoria sensível em IPC e eficiência energética. Frequências até 5.4 GHz garantem performance robusta em single-thread. Suporte a DDR5 e PCIe 5.0 coloca você na vanguarda da tecnologia. TDP de 65W mantém consumo controlado, viável em coolers de qualidade. Uma escolha versátil para qualquer tipo de workload.",
    precoMedio: "R$ 2399",
    velocidade: 94,
    media: 96,
    overclock: 110,
    custo: 74,
    fps: {
      "League of Legends": "240 FPS",
      "CS 2": "300 FPS",
      "PUBG": "200 FPS",
      "Overwatch": "230 FPS",
      
    }
  },
  {
    nome: "Intel Core i9-13900K",
    img: "assets/Intel_i913900K.jpg",
    icon: "assets/Intel_Icon.png",
    desc: "24 núcleos, 32 threads, 3.0 GHz até 5.8 GHz, Raptor Lake. Lançamento: 2022.",
    fullDesc: "O Intel Core i9-13900K é o topo da linha de processadores para usuários que não aceitam compromissos. Com impressionantes 24 núcleos (8 P-cores + 16 E-cores) e 32 threads, oferece potência bruta incomparável para renderização, compilação e streaming simultâneo. Frequências até 5.8 GHz em P-cores garantem gaming fluido em qualquer resolução e taxa de frames. Arquitetura Raptor Lake otimizada com híbrida dinâmica maximiza eficiência. Consumo de até 125W TDP exige cooler de ponta, mas vale o investimento. Definição de performance para criadores e profissionais exigentes.",
    precoMedio: "R$ 5999",
    velocidade: 100,
    media: 100,
    overclock: 118,
    custo: 65,
    fps: {
      "League of Legends": "300 FPS",
      "CS 2": "350 FPS",
      "PUBG": "240 FPS",
      "Overwatch": "280 FPS",
      
    }
  }
];

const gpus = [
  {
    nome: "GeForce RTX 3060 12GB",
    img: "assets/GeForce_RTX3060_12GB.jpg",
    icon: "assets/GPU_B.png",
    desc: "3584 CUDA cores, 1.78 GHz, 12GB GDDR6, 360W TDP. Lançamento: 2021.",
    fullDesc: "A RTX 3060 12GB é uma opção versátil para gamers e criadores que equilibram performance e custo. Com 3584 CUDA cores e 12GB de memória GDDR6, oferece suficiente para games em 1080p/1440p com altas configurações. Ray tracing e DLSS habilitados amplificam realismos visuais significativamente. Ideal para edição de vídeo 4K e criação de conteúdo médio. Consumo de 360W exige fonte robusta e cooler adequado. Suporte NVIDIA oferece driver updates frequentes e otimizações. Uma escolha sólida para quem busca desempenho sem quebrar o banco.",
    precoMedio: "R$ 2199",
    velocidade: 82,
    media: 85,
    overclock: 100,
    custo: 78,
    fps: {
      "League of Legends": "220 FPS",
      "CS 2": "240 FPS",
      "PUBG": "120 FPS",
      "Overwatch": "180 FPS",
      
    }
  },
  {
    nome: "AMD Radeon RX 6600 8GB",
    img: "assets/AMD Radeon RX 6600 8GB.jpg",
    icon: "assets/GPU_B.png",
    desc: "1792 Stream Processors, 2.04 GHz, 8GB GDDR6, 150W TDP. Lançamento: 2021.",
    fullDesc: "A Radeon RX 6600 é a escolha de entrada perfeita para gamers orçamentários. Com 1792 Stream Processors e 8GB GDDR6, oferece gaming fluido em 1080p e 1440p em títulos moderados. TDP reduzido de 150W resulta em eficiência energética superior, exigindo menos consumo elétrico. Suporte a ray tracing via Raytracing cores melhora visuais realistas. RDNA 2 oferece bom desempenho por watt. Cooler com dois ventiladores mantém temperaturas controladas. Excelente para quem quer entrar em gaming 1440p com investimento mínimo.",
    precoMedio: "R$ 1599",
    velocidade: 76,
    media: 78,
    overclock: 92,
    custo: 82,
    fps: {
      "League of Legends": "200 FPS",
      "CS 2": "220 FPS",
      "PUBG": "100 FPS",
      "Overwatch": "160 FPS",
      
    }
  },
  {
    nome: "GeForce GTX 1650 4GB",
    img: "assets/GeForce GTX 1650 4GB.jpg",
    icon: "assets/GPU_B.png",
    desc: "896 CUDA cores, 1.66 GHz, 4GB GDDR5, 75W TDP. Lançamento: 2019.",
    fullDesc: "A GTX 1650 é ideal para gamers iniciantes e criadores que buscam GPU acessível. Com 896 CUDA cores e 4GB GDDR5, oferece suficiente para 1080p em configurações médias-altas. TDP minúsculo de 75W significa sem necessidade de conector PCIe de poder adicional, alimentando-se apenas pelo slot. Geração Turing ainda oferece ótimo desempenho por watt. Sem ray tracing, mas DLSS disponível para alguns títulos. Cooler passivo de baixo ruído mantém sistemas silenciosos. Perfeita para upgrades minimais em PCs existentes ou construir gaming entry-level com orçamento apertado.",
    precoMedio: "R$ 999",
    velocidade: 58,
    media: 62,
    overclock: 75,
    custo: 88,
    fps: {
      "League of Legends": "120 FPS",
      "CS 2": "140 FPS",
      "PUBG": "60 FPS",
      "Overwatch": "90 FPS",
      
    }
  },
  {
    nome: "GeForce RTX 4060 8GB",
    img: "assets/GeForce RTX 4060 8GB.jpg",
    icon: "assets/GPU_B.png",
    desc: "3072 CUDA cores, 1.83 GHz, 8GB GDDR6, 115W TDP. Lançamento: 2023.",
    fullDesc: "A RTX 4060 é a GPU ideal para gaming 1440p moderno com ótimo custo-benefício. Com 3072 CUDA cores e 8GB GDDR6, oferece excelente desempenho em títulos contemporâneos com ray tracing ativo. Arquitetura Ada traz melhorias significativas em eficiência e suporte DLSS 3 com frame generation. TDP de apenas 115W permite usar com fontes de qualidade modesta e coolers compactos. Sem conector 12VHPWR necessário, apenas 8-pin adicional. Multigeneração de suporte de driver garante viabilidade futura. Escolha versátil para quem busca performance 1440p sem gastar excessivamente.",
    precoMedio: "R$ 2599",
    velocidade: 85,
    media: 88,
    overclock: 105,
    custo: 80,
    fps: {
      "League of Legends": "280 FPS",
      "CS 2": "300 FPS",
      "PUBG": "160 FPS",
      "Overwatch": "220 FPS",
      
    }
  },
  {
    nome: "AMD Radeon RX 6700 XT 12GB",
    img: "assets/AMD Radeon RX 6700 XT.jpeg",
    icon: "assets/GPU_B.png",
    desc: "2560 Stream Processors, 2.42 GHz, 12GB GDDR6, 250W TDP. Lançamento: 2021.",
    fullDesc: "A Radeon RX 6700 XT é uma GPU de mid-range poderosa para 1440p high-end e 4K gaming em títulos menos exigentes. Com 2560 Stream Processors e 12GB GDDR6, oferece memória generosa para texturas de alta resolução. RDNA 2 mantém eficiência energética com TDP de 250W. Ray tracing acelera visuais realistas enquanto acompanha taxas altas. Suporte para AMD FidelityFX Super Resolution (FSR) melhora performance em muitos títulos. Cooler com três ventiladores gerencia calor eficientemente. Ótima alternativa à GeForce para quem prefere ecossistema AMD e busca gaming 1440p premium.",
    precoMedio: "R$ 3499",
    velocidade: 91,
    media: 93,
    overclock: 108,
    custo: 76,
    fps: {
      "League of Legends": "300 FPS",
      "CS 2": "320 FPS",
      "PUBG": "180 FPS",
      "Overwatch": "260 FPS",
      
    }
  },
  {
    nome: "GeForce RTX 3050 8GB",
    img: "assets/GeForce RTX 3050 8GB2.jpg",
    icon: "assets/GPU_B.png",
    desc: "2560 CUDA cores, 1.78 GHz, 8GB GDDR6, 130W TDP. Lançamento: 2022.",
    fullDesc: "A RTX 3050 oferece gaming 1080p sólido com ray tracing e DLSS para expandir capacidades. Com 2560 CUDA cores e 8GB GDDR6, oferece suficiente para 1080p max settings em praticamente todos os títulos modernos. Geração Ampere oferece ray tracing eficiente e DLSS 2 para upscaling inteligente. TDP de apenas 130W permite integração em sistemas compactos e eficientes. Suporte Nvidia oferece driver updates regulares. Cooler duplo mantém temperaturas saudáveis. Uma escolha sólida para gamers que buscam 1080p fluido com visuais de qualidade sem gastar muito.",
    precoMedio: "R$ 1199",
    velocidade: 74,
    media: 76,
    overclock: 90,
    custo: 81,
    fps: {
      "League of Legends": "180 FPS",
      "CS 2": "200 FPS",
      "PUBG": "110 FPS",
      "Overwatch": "150 FPS",
      
    }
  }
];

let currentType = "cpu";
let currentIndex = 0;

function renderBenchmark(type, index) {
  const data = type === "cpu" ? cpus : gpus;
  const comp = data[index];
  
  document.getElementById("main-bench-icon").src = comp.icon;
  document.getElementById("bench-title").textContent = comp.nome;
  document.getElementById("bench-main-img").src = comp.img;
  document.getElementById("bench-desc").innerHTML = `<p>${comp.desc}</p>`;
  
  // Render full description na coluna esquerda
  const fullDescEl = document.getElementById("bench-full-desc");
  if (fullDescEl && comp.fullDesc) {
    fullDescEl.innerHTML = `<p>${comp.fullDesc}</p>`;
  }
  
  // Render preço médio em bloco separado (acima dos scores)
  const priceEl = document.getElementById("bench-price");
  if (priceEl) {
    priceEl.innerHTML = `
      <span class="price-label">Preço Médio:</span>
      <span class="price-value">${comp.precoMedio ? comp.precoMedio : '—'}</span>
    `;
  }

  // Render scores com escala 1-100 (overclock pode ir até 120)
  document.getElementById("bench-scores").innerHTML = `
    <div class="score-item">
      <span class="score-label">Velocidade:</span> 
      <span class="score-value">${comp.velocidade}/100</span>
    </div>
    <div class="score-item">
      <span class="score-label">Classificação Média:</span> 
      <span class="score-value">${comp.media}/100</span>
    </div>
    <div class="score-item">
      <span class="score-label">Classificação com Overclock:</span> 
      <span class="score-value">${comp.overclock > 100 ? comp.overclock + '/120' : comp.overclock + '/100'}</span>
    </div>
    <div class="score-item">
      <span class="score-label">Custo Benefício:</span> 
      <span class="score-value">${comp.custo}/100</span>
    </div>
  `;
  
  // Render FPS em jogos
  let fpsHtml = '<div class="fps-section"><h4>Média de FPS em Jogos</h4>';
  for (let [game, fps] of Object.entries(comp.fps)) {
    const fpsNum = parseInt(fps);
    let fpsClass = 'fps-high';
    if (fpsNum < 120) fpsClass = 'fps-low';
    else if (fpsNum < 180) fpsClass = 'fps-medium';
    
    fpsHtml += `
      <div class="fps-item">
        <span class="fps-game">${game}:</span>
        <span class="fps-value ${fpsClass}">${fps}</span>
      </div>
    `;
  }
  fpsHtml += '</div>';
  document.getElementById("bench-fps").innerHTML = fpsHtml;
  
  // Render cards
  const options = document.getElementById("bench-options");
  options.innerHTML = "";
  data.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "bench-card" + (i === index ? " selected" : "");
    card.innerHTML = `<img src="${item.img}" alt="${item.nome}"><span class="bench-card-title">${item.nome}</span>`;
    card.onclick = () => {
      currentIndex = i;
      renderBenchmark(currentType, currentIndex);
    };
    options.appendChild(card);
  });
}

document.getElementById("toggle-bench").onclick = function() {
  currentType = currentType === "cpu" ? "gpu" : "cpu";
  currentIndex = 0;
  renderBenchmark(currentType, currentIndex);
  this.textContent = currentType === "cpu" ? "Ver GPU" : "Ver CPU";
};

document.getElementById("benchmark-toggle").onmouseover = function() {
  this.classList.add("hovered");
};
document.getElementById("benchmark-toggle").onmouseout = function() {
  this.classList.remove("hovered");
};

// Detectar parâmetro de URL para carregar tipo correto
const urlParams = new URLSearchParams(window.location.search);
const typeParam = urlParams.get('type');
if (typeParam === 'gpu') {
  currentType = 'gpu';
  document.getElementById("toggle-bench").textContent = "Ver CPU";
}

// Inicialização
renderBenchmark(currentType, currentIndex);
