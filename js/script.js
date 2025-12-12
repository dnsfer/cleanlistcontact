let formattedPhones = [];
let startTime = 0;

const BATCH_SIZE = 5000;
const UPDATE_INTERVAL = 100;

document.getElementById('fileInput').addEventListener('change', handleFile);

const dropArea = document.getElementById('dropArea');
dropArea.addEventListener('dragover', handleDragOver);
dropArea.addEventListener('dragleave', handleDragLeave);
dropArea.addEventListener('drop', handleDrop);

function handleDragOver(e) {
  e.preventDefault();
  e.stopPropagation();
  dropArea.classList.add('dragover');
}

function handleDragLeave(e) {
  e.preventDefault();
  e.stopPropagation();
  dropArea.classList.remove('dragover');
}

function handleDrop(e) {
  e.preventDefault();
  e.stopPropagation();
  dropArea.classList.remove('dragover');

  const files = e.dataTransfer.files;
  if (files.length) {
    handleFile({ target: { files } });
  }
}

function handleFile(e) {
  const file = e.target.files[0];
  if (!file) return;

  formattedPhones = [];
  startTime = performance.now();

  showLoading(true);
  document.getElementById('progressContainer').style.display = 'block';

  const reader = new FileReader();

  reader.onload = function (e) {
    try {
      processExcelFile(e.target.result, file.name);
    } catch (error) {
      alert('Erro ao processar o arquivo: ' + error.message);
      showLoading(false);
    }
  };

  if (file.name.endsWith('.csv')) {
    reader.readAsText(file);
  } else {
    reader.readAsArrayBuffer(file);
  }
}

function processExcelFile(data, fileName) {
    let workbook;
    let jsonData;

    if(fileName.endsWith('.csv')){
        jsonData = XLSX.utils.sheet_to_json(XLSX.utils.csv_to_sheet(data))
    } else{
        workbook = XLSX.read(data, { type: 'array' });

        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        jsonData = XLSX.utils.sheet_to_json(firstSheet);
    }

    processInBatches(jsonData);
}

function processInBatches(data){
  const totalRows = data.length;
  const phoneColumn = findPhoneColumn(data[0]);

  if (!phoneColumn) {
    alert('Coluna de nome de telefone não encontrada.');
    showLoading(false);
    return;
  }


let processed = 0;
const totalBatches = Math.ceil(totalRows / BATCH_SIZE);

function processBatch(batchIndex) {
  const start = batchIndex * BATCH_SIZE;
  const end = Math.min(start + BATCH_SIZE, totalRows);

  for(let i = start; i < end; i++) {
    const row = data[i];
    const phone = row[phoneColumn];
    if (phone) {
      const formatted = formatPhone(phone.toString());
      if (formatted) {
        formattedPhones.push(formatted);
      }
    }
    processed++;
  }


  const progress = Math.floor((processed / totalRows) * 100);
  updateProgress(progress);

  if(end < totalRows){
    setTimeout(() => processBatch(batchIndex + 1), 0);
  } else{
    const endTime = performance.now();
    const processTime = ((endTime - startTime) / 1000).toFixed(2);
    documento.getElementById('processTime').textContent = processTime;

    displayResults();
    showLoading(false);
    document.getElementById('downloadBtn').disabled = false;
  }
}

  processBatch(0);
}

function findPhoneColumn(firstRow){
  const phoneKeywords = ['phone', 'telefone', 'celular', 'contact', 'whatsapp', 'mobile', 'fone', 'número', 'numero', 'id'];

  for(const key in firstRow){
    const lowerKey = key.toLowerCase();
    if (phoneKeywords.some(kw => lowerKey.includes(kw))){
      return key;
    }
  }
}

for (const key in firstRow){
    const value = firstRow[key]?.tostring()
}