document.addEventListener('DOMContentLoaded', () => {

    // --- BANCO DE DADOS DE CARROS (AGORA COM MAIS DETALHES) ---
    const carImageUrl = 'https://static.vecteezy.com/system/resources/thumbnails/045/762/988/small_2x/top-view-of-maroon-sports-car-on-the-transparent-background-format-png.png';
    const cars = [
        {
            id: 'city',
            name: 'Honda City',
            price: 'R$ 137.300,00',
            description: 'O Honda City combina um design sofisticado com tecnologia de ponta e um desempenho surpreendente. Ideal para a cidade e para a estrada, oferece conforto e segurança.',
            specs: [
                { name: 'Motor', value: '1.5L 16V DOHC i-VTEC' },
                { name: 'Potência', value: '126 cv' },
                { name: 'Transmissão', value: 'CVT de 7 velocidades' },
                { name: 'Porta-malas', value: '519 litros' },
                { name: 'Multimídia', value: 'Tela de 8" com Apple CarPlay' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'white', image: carImageUrl },
                { name: 'black', image: carImageUrl },
                { name: 'silver', image: carImageUrl }
            ]
        },
        {
            id: 'hrv',
            name: 'Honda HR-V',
            price: 'R$ 195.800,00',
            description: 'O SUV que combina design, tecnologia e performance. O Honda HR-V oferece versatilidade para o seu dia a dia e conforto para suas viagens.',
            specs: [
                { name: 'Motor', value: '1.5L VTEC Turbo Flex' },
                { name: 'Potência', value: '177 cv' },
                { name: 'Transmissão', value: 'CVT de 7 velocidades' },
                { name: 'Porta-malas', value: '354 litros' },
                { name: 'Segurança', value: 'Honda SENSING' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'blue', image: carImageUrl },
                { name: 'white', image: carImageUrl },
                { name: 'black', image: carImageUrl }
            ]
        },
        {
            id: 'civic',
            name: 'Honda Civic',
            price: 'R$ 265.900,00',
            description: 'O Honda Civic Híbrido une o melhor de dois mundos: performance e eficiência. Uma experiência de condução única com um design inconfundível.',
            specs: [
                { name: 'Motor', value: '2.0L e:HEV Híbrido' },
                { name: 'Potência Combinada', value: '184 cv' },
                { name: 'Transmissão', value: 'e-CVT' },
                { name: 'Porta-malas', value: '495 litros' },
                { name: 'Tecnologia', value: 'Teto Solar e MyHonda Connect' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'white', image: carImageUrl },
                { name: 'black', image: carImageUrl },
                { name: 'blue', image: carImageUrl }
            ]
        },
        {
            id: 'accord',
            name: 'Honda Accord',
            price: 'R$ 332.400,00',
            description: 'Luxo, sofisticação e tecnologia híbrida. O Honda Accord redefine o conceito de sedan premium com um conjunto completo de segurança e conforto.',
            specs: [
                { name: 'Motor', value: '2.0L e:HEV Híbrido' },
                { name: 'Potência Combinada', value: '184 cv' },
                { name: 'Transmissão', value: 'e-CVT' },
                { name: 'Porta-malas', value: '574 litros' },
                { name: 'Conforto', value: 'Bancos em couro com ajuste elétrico' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'black', image: carImageUrl },
                { name: 'white', image: carImageUrl },
                { name: 'silver', image: carImageUrl }
            ]
        },
        {
            id: 'crv',
            name: 'Honda CR-V',
            price: 'R$ 352.900,00',
            description: 'O CR-V eleva o padrão de SUVs com um design robusto, amplo espaço interno e a mais avançada tecnologia de segurança.',
            specs: [
                { name: 'Motor', value: '1.5L Turbo' },
                { name: 'Potência', value: '190 cv' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'silver', image: carImageUrl },
                { name: 'white', image: carImageUrl }
            ]
        },
        {
            id: 'zrv',
            name: 'Honda ZR-V',
            price: 'R$ 214.500,00',
            description: 'O SUV que desafia o convencional. Com design arrojado e dirigibilidade esportiva, o ZR-V é perfeito para a vida urbana.',
            specs: [
                { name: 'Motor', value: '2.0L 16V' },
                { name: 'Potência', value: '161 cv' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'white', image: carImageUrl },
                { name: 'blue', image: carImageUrl }
            ]
        },
        {
            id: 'type-r',
            name: 'Civic Type R',
            price: 'R$ 429.900,00',
            description: 'A lenda das pistas, agora para as ruas. O Type R é a expressão máxima de performance e engenharia da Honda.',
            specs: [
                { name: 'Motor', value: '2.0L VTEC Turbo' },
                { name: 'Potência', value: '297 cv' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'white', image: carImageUrl },
                { name: 'black', image: carImageUrl }
            ]
        },
        {
            id: 'nsx',
            name: 'Honda NSX',
            price: 'R$ 1.500.000,00',
            description: 'O supercarro híbrido que une performance extrema e tecnologia de ponta. Uma obra-prima da engenharia automotiva.',
            specs: [
                { name: 'Motor', value: '3.5L V6 Híbrido' },
                { name: 'Potência', value: '581 cv' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'blue', image: carImageUrl },
                { name: 'white', image: carImageUrl }
            ]
        },
        {
            id: 'honda-e',
            name: 'Honda e',
            price: 'R$ 250.000,00',
            description: 'O futuro é agora. O Honda e é um carro 100% elétrico com design minimalista e tecnologia focada na vida urbana.',
            specs: [
                { name: 'Motor', value: 'Elétrico' },
                { name: 'Potência', value: '154 cv' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'white', image: carImageUrl },
                { name: 'blue', image: carImageUrl }
            ]
        },
        {
            id: 'wrv',
            name: 'Honda WR-V',
            price: 'R$ 117.900,00',
            description: 'Robusto e versátil, o WR-V é o parceiro ideal para qualquer aventura, seja na cidade ou fora dela.',
            specs: [
                { name: 'Motor', value: '1.5L Flex' },
                { name: 'Potência', value: '116 cv' }
            ],
            defaultImage: carImageUrl,
            colors: [
                { name: 'silver', image: carImageUrl },
                { name: 'white', image: carImageUrl }
            ]
        }
    ];

    // --- FUNÇÕES GERAIS ---

    function shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // --- LÓGICA PARA A PÁGINA INDEX.HTML ---
    const indexPageContainer = document.getElementById('dynamic-vehicle-sections');
    if (indexPageContainer) {

        function renderIndexCars(containerId, carsToDisplay) {
            const container = document.getElementById(containerId);
            if (!container) return;

            let htmlContent = '';
            carsToDisplay.forEach(car => {
                const colorDotsHtml = car.colors.map((color, index) =>
                    `<span class="color-dot ${color.name} ${index === 0 ? 'active' : ''}" data-image="${color.image}"></span>`
                ).join('');

                // ATUALIZAÇÃO: O link agora inclui o parâmetro "?car=" com o ID do carro
                htmlContent += `
                    <a href="details.html?car=${car.id}" class="car-card">
                        <div class="card-image">
                            <img id="car-image-${car.id}-${containerId}" src="${car.defaultImage}" alt="${car.name}">
                        </div>
                        <div class="card-content">
                            <h2 class="car-title">${car.name}</h2>
                            <div class="color-selector" data-car-id="${car.id}" data-container-id="${containerId}">
                                ${colorDotsHtml}
                            </div>
                            <p class="car-price">A partir de <strong>${car.price}</strong></p>
                            <button class="buy-button">Ver Detalhes</button>
                        </div>
                    </a>
                `;
            });
            container.innerHTML = htmlContent;
        }

        const sections = [
            { id: 'popular-cars-container', count: 3 },
            { id: 'suv-cars-container', count: 3 },
            { id: 'sedan-cars-container', count: 3 },
            { id: 'performance-cars-container', count: 3 }
        ];

        sections.forEach(section => {
            const shuffledCars = shuffleArray(cars);
            renderIndexCars(section.id, shuffledCars.slice(0, section.count));
        });

        indexPageContainer.addEventListener('click', (event) => {
            const colorDot = event.target.closest('.color-dot');
            if (!colorDot) return;
            
            event.preventDefault();
            event.stopPropagation();

            const colorSelector = colorDot.parentElement;
            const newImage = colorDot.dataset.image;
            const carId = colorSelector.dataset.carId;
            const containerId = colorSelector.dataset.containerId;
            const carImage = document.getElementById(`car-image-${carId}-${containerId}`);
            
            if (carImage) carImage.src = newImage;
            
            colorSelector.querySelectorAll('.color-dot').forEach(dot => dot.classList.remove('active'));
            colorDot.classList.add('active');
        });
    }

    // --- NOVA LÓGICA PARA A PÁGINA DETAILS.HTML ---
    const detailsPageContainer = document.querySelector('.details-container');
    if (detailsPageContainer) {
        
        function populateDetailsPage() {
            const urlParams = new URLSearchParams(window.location.search);
            const carId = urlParams.get('car');
            const selectedCar = cars.find(car => car.id === carId);

            if (!selectedCar) {
                detailsPageContainer.innerHTML = '<h1>Carro não encontrado</h1>';
                return;
            }

            // Preenche os elementos da página com os dados do carro selecionado
            document.title = `${selectedCar.name} | Honda`;
            document.getElementById('car-image-details').src = selectedCar.defaultImage;
            document.getElementById('car-image-details').alt = selectedCar.name;
            document.getElementById('details-car-title').textContent = selectedCar.name;
            document.getElementById('details-car-price').innerHTML = `A partir de <strong>${selectedCar.price}</strong>`;
            document.getElementById('details-description-text').textContent = selectedCar.description;
            
            // Preenche a lista de especificações
            const specsList = document.getElementById('details-specs-list');
            specsList.innerHTML = selectedCar.specs.map(spec => 
                `<li><span>${spec.name}</span><span>${spec.value}</span></li>`
            ).join('');

            // Preenche o seletor de cores
            const colorSelector = document.getElementById('details-color-selector');
            colorSelector.innerHTML = selectedCar.colors.map((color, index) =>
                `<span class="color-dot ${color.name} ${index === 0 ? 'active' : ''}" data-image="${color.image}"></span>`
            ).join('');
        }

        populateDetailsPage();

        // Adiciona o event listener para a troca de cores na página de detalhes
        detailsPageContainer.addEventListener('click', (event) => {
            const colorDot = event.target.closest('.color-dot');
            if(!colorDot) return;

            const newImage = colorDot.dataset.image;
            const carImage = document.getElementById('car-image-details');
            
            if(carImage) carImage.src = newImage;
            
            colorDot.parentElement.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            colorDot.classList.add('active');
        });
    }
});