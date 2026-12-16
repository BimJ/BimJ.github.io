    // --- DATA ---
    let metricDefinitions = []; 
    
    // Grunddata
    let chartData = {
        labels: [], 
        datasets: [
            {
                label: 'Arbetstimmar',
                data: [],
                backgroundColor: '#9ca3af',
                borderColor: '#6b7280',
                borderWidth: 1,
                yAxisID: 'y', // Vänster axel
                order: 1
            }
        ]
    };

    // Vi behöver TVÅ diagram-instanser nu
    let mainChartInstance = null;
    let detailChartInstance = null;

    // --- FÄRGER ---
    const presetColors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#6366f1', '#84cc16', '#64748b'];
    
    // Funktion för att generera palett till cirkeldiagram (per person)
    function getPiePalette(count) {
        let palette = [];
        for (let i = 0; i < count; i++) {
            palette.push(presetColors[i % presetColors.length]);
        }
        return palette;
    }

    // Initiera färgpaletten i UI
    function initColorPalette() {
        const container = document.getElementById('colorPalette');
        const hiddenInput = document.getElementById('selectedColor');
        container.innerHTML = '';
        
        presetColors.forEach((color, index) => {
            const div = document.createElement('div');
            div.className = 'color-option';
            div.style.backgroundColor = color;
            if (index === 0) {
                div.classList.add('selected');
                hiddenInput.value = color;
            }
            div.onclick = function() {
                document.querySelectorAll('.color-option').forEach(el => el.classList.remove('selected'));
                div.classList.add('selected');
                hiddenInput.value = color;
            };
            container.appendChild(div);
        });
    }
    initColorPalette();

    // --- LOGIK: LÄGG TILL ---

    function addMetricDefinition() {
        const nameInput = document.getElementById('metricName');
        const colorVal = document.getElementById('selectedColor').value; 
        const name = nameInput.value.trim();

        if (!name) return alert("Skriv in ett namn!");

        const id = 'metric_' + Date.now();
        const newMetric = { id: id, label: name, color: colorVal };
        metricDefinitions.push(newMetric);

        // Lägg till dataset (för stapeldiagrammet)
        chartData.datasets.push({
            label: name,
            data: new Array(chartData.labels.length).fill(0),
            backgroundColor: newMetric.color,
            borderColor: newMetric.color,
            borderWidth: 1,
            yAxisID: 'y1' // Höger axel för statistik
        });

        renderMetricBadges();
        generateDynamicInputs();
        updateTableHeader();
        updatePieSelector(); // Uppdatera dropdown för cirkeldiagrammet
        
        nameInput.value = '';
        updateAllCharts();
    }

    function renderMetricBadges() {
        const container = document.getElementById('activeMetricsList');
        container.innerHTML = '';
        metricDefinitions.forEach(m => {
            const badge = document.createElement('span');
            badge.className = 'metric-badge';
            badge.style.backgroundColor = m.color;
            badge.innerText = m.label;
            container.appendChild(badge);
        });
    }

    function generateDynamicInputs() {
        const container = document.getElementById('dynamicInputs');
        if (metricDefinitions.length > 0) container.style.display = 'block';
        
        container.innerHTML = '<h3>Fyll i statistik:</h3>';
        metricDefinitions.forEach(m => {
            const label = document.createElement('label');
            label.innerText = m.label;
            label.style.color = m.color;
            
            const input = document.createElement('input');
            input.type = 'number';
            input.id = 'input_' + m.id;
            input.placeholder = `Antal ${m.label}`;
            input.value = 0;
            container.appendChild(label);
            container.appendChild(input);
        });
    }

    function updateTableHeader() {
        const headerRow = document.getElementById('tableHeader');
        headerRow.innerHTML = '<th>Namn</th><th>Timmar</th>'; 
        metricDefinitions.forEach(m => {
            const th = document.createElement('th');
            th.innerText = m.label;
            th.style.color = m.color;
            headerRow.appendChild(th);
        });
        const thDel = document.createElement('th');
        thDel.innerText = 'Åtgärd';
        headerRow.appendChild(thDel);
        renderTableRows(); 
    }

    // Uppdatera listan där man väljer vad cirkeldiagrammet ska visa
    function updatePieSelector() {
        const selector = document.getElementById('pieMetricSelector');
        const currentVal = selector.value;
        
        selector.innerHTML = '<option value="0">Arbetstimmar</option>';
        metricDefinitions.forEach((m, index) => {
            // index + 1 eftersom timmar är på plats 0
            selector.innerHTML += `<option value="${index + 1}">${m.label}</option>`;
        });

        if(currentVal) selector.value = currentVal; 
    }

    // --- LOGIK: LÄGG TILL PERSONAL ---
    document.getElementById('employeeForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('empName').value;
        const hours = Number(document.getElementById('empHours').value);

        chartData.labels.push(name);
        chartData.datasets[0].data.push(hours); 

        let dsIndex = 1;
        metricDefinitions.forEach(m => {
            const val = Number(document.getElementById('input_' + m.id).value || 0);
            chartData.datasets[dsIndex].data.push(val);
            document.getElementById('input_' + m.id).value = 0;
            dsIndex++;
        });

        document.getElementById('empName').value = '';
        document.getElementById('empHours').value = '';
        document.getElementById('empName').focus();

        renderTableRows();
        updateSummary();
        updateAllCharts();
    });

    function renderTableRows() {
        const tbody = document.querySelector('#dataTable tbody');
        tbody.innerHTML = '';
        chartData.labels.forEach((name, i) => {
            const tr = document.createElement('tr');
            let html = `<td>${name}</td><td>${chartData.datasets[0].data[i]}</td>`;
            for (let d = 1; d < chartData.datasets.length; d++) {
                html += `<td>${chartData.datasets[d].data[i]}</td>`;
            }
            html += `<td><button class="btn-danger" onclick="removePerson(${i})">Ta bort</button></td>`;
            tr.innerHTML = html;
            tbody.appendChild(tr);
        });
    }

    function removePerson(index) {
        if(!confirm("Vill du ta bort " + chartData.labels[index] + "?")) return;
        chartData.labels.splice(index, 1);
        chartData.datasets.forEach(ds => {
            ds.data.splice(index, 1);
        });
        renderTableRows();
        updateSummary();
        updateAllCharts();
    }

    function updateSummary() {
        const box = document.getElementById('summaryBox');
        if (chartData.labels.length === 0) {
            box.innerText = "Ingen data inlagd ännu.";
            return;
        }
        let html = '';
        chartData.datasets.forEach(ds => {
            const sum = ds.data.reduce((a, b) => Number(a) + Number(b), 0);
            html += `<span class="summary-item">${ds.label}: ${sum} st</span>`;
        });
        box.innerHTML = html;
    }

    function updateAllCharts() {
        updateMainChart();
        updateDetailChart();
    }

    // --- GRAF 1: STAPELDIAGRAMMET (Totalen) ---
    function updateMainChart() {
        const ctx = document.getElementById('mainChart').getContext('2d');
        const type = document.getElementById('mainChartType').value; // Bar eller Line

        if (mainChartInstance) mainChartInstance.destroy();

        // Skapa en kopia av datan för stapeldiagrammet
        let displayData = {
            labels: chartData.labels,
            datasets: []
        };

        chartData.datasets.forEach(ds => {
            let newDs = Object.assign({}, ds);
            if(type === 'line') { 
                newDs.fill = false; 
                newDs.tension = 0.3; 
            }
            displayData.datasets.push(newDs);
        });

        mainChartInstance = new Chart(ctx, {
            type: type,
            data: displayData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    y: { 
                        type: 'linear', display: true, position: 'left',
                        title: { display: true, text: 'Timmar' },
                        beginAtZero: true
                    },
                    y1: {
                        type: 'linear', display: true, position: 'right',
                        title: { display: true, text: 'Antal' },
                        grid: { drawOnChartArea: false }, // Dölj rutnät för att minska kladd
                        beginAtZero: true
                    }
                },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // --- GRAF 2: CIRKELDIAGRAMMET (Detalj) ---
    function updateDetailChart() {
        const ctx = document.getElementById('detailChart').getContext('2d');
        const type = document.getElementById('pieType').value;
        const selectedIndex = document.getElementById('pieMetricSelector').value;

        if (detailChartInstance) detailChartInstance.destroy();

        // Hämta det valda datasetet
        let sourceDs = chartData.datasets[parseInt(selectedIndex)];
        
        // Skapa data specifikt för cirkeln
        let pieData = {
            labels: chartData.labels, // Namnen
            datasets: [{
                data: sourceDs.data, // Siffrorna (t.ex. chattar)
                backgroundColor: getPiePalette(chartData.labels.length), // FÄRGER PER PERSON
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        };

        detailChartInstance = new Chart(ctx, {
            type: type,
            data: pieData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right' }, // Lista namnen till höger
                    title: {
                        display: true,
                        text: 'Fördelning: ' + sourceDs.label,
                        font: { size: 16 }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let val = context.parsed;
                                let total = context.dataset.data.reduce((a, b) => a + b, 0);
                                let percentage = Math.round((val / total) * 100) + '%';
                                return `${context.label}: ${val} (${percentage})`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Start
    updatePieSelector();
    updateAllCharts();
