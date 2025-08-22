        document.addEventListener('DOMContentLoaded', function() {
            const dropzone = document.getElementById('dropzone');
            const fileInput = document.getElementById('file-input');
            const browseBtn = document.getElementById('browse-btn');
            const previewGrid = document.getElementById('preview-grid');
            const clearAllBtn = document.getElementById('clear-all');
            const uploadBtn = document.getElementById('upload-btn');
            const countElement = document.getElementById('count');
            const statusElement = document.getElementById('status');
            
            let files = [];
            
            browseBtn.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', handleFileSelect);
            clearAllBtn.addEventListener('click', clearAllFiles);
            uploadBtn.addEventListener('click', uploadFiles);
            

            //Motivo de abrir nova gui
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                dropzone.addEventListener(eventName, preventDefaults, false);
            });
            
            function preventDefaults(e) {
                e.preventDefault();
                e.stopPropagation();
            }
            
            ['dragenter', 'dragover'].forEach(eventName => {
                dropzone.addEventListener(eventName, highlight, false);
            });
            
            ['dragleave', 'drop'].forEach(eventName => {
                dropzone.addEventListener(eventName, unhighlight, false);
            });
            
            function highlight() {
                dropzone.classList.add('active');
            }
            
            function unhighlight() {
                dropzone.classList.remove('active');
            }
            
            dropzone.addEventListener('drop', handleDrop, false);
            
            function handleDrop(e) {
                const dt = e.dataTransfer;
                const droppedFiles = dt.files;
                handleFiles(droppedFiles);
            }
            
            function handleFileSelect(e) {
                const selectedFiles = e.target.files;
                handleFiles(selectedFiles);
            }
            
            function handleFiles(newFiles) {
                for (let i = 0; i < newFiles.length; i++) {
                    const file = newFiles[i];
                    
                    // Verificar se é uma imagem
                    if (!file.type.match('image.*')) {
                        statusElement.textContent = 'Apenas arquivos de imagem são permitidos!';
                        continue;
                    }
                    
                    // Verificar se o arquivo já foi adicionado
                    if (files.some(f => f.name === file.name && f.size === file.size)) {
                        statusElement.textContent = `O arquivo ${file.name} já foi adicionado.`;
                        continue;
                    }
                    
                    files.push(file);
                    
                    // Criar preview da imagem
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const previewItem = document.createElement('div');
                        previewItem.className = 'preview-item';
                        
                        const img = document.createElement('img');
                        img.src = e.target.result;
                        img.className = 'preview-img';
                        
                        const removeBtn = document.createElement('button');
                        removeBtn.className = 'remove-btn';
                        removeBtn.textContent = '×';
                        removeBtn.addEventListener('click', () => removeFile(file, previewItem));
                        
                        previewItem.appendChild(img);
                        previewItem.appendChild(removeBtn);
                        previewGrid.appendChild(previewItem);
                        
                        updateCount();
                    };
                    reader.readAsDataURL(file);
                }
            }
            
            function removeFile(fileToRemove, previewElement) {
                files = files.filter(file => file !== fileToRemove);
                previewGrid.removeChild(previewElement);
                updateCount();
            }
            
            function clearAllFiles() {
                files = [];
                previewGrid.innerHTML = '';
                updateCount();
                statusElement.textContent = 'Todas as imagens foram removidas.';
            }
            
            function updateCount() {
                countElement.textContent = files.length;
                uploadBtn.disabled = files.length === 0;
                
                if (files.length === 0) {
                    statusElement.textContent = 'Nenhuma imagem selecionada.';
                } else {
                    statusElement.textContent = '';
                }
            }
            
            function uploadFiles() {
                if (files.length === 0) {
                    statusElement.textContent = 'Nenhuma imagem para fazer upload.';
                    return;
                }
                
                statusElement.textContent = 'Fazendo upload...';
                uploadBtn.disabled = true;
                
                // Simular upload (substitua com sua lógica real de upload)
                setTimeout(() => {
                    statusElement.textContent = `Upload de ${files.length} imagem(ns) concluído com sucesso!`;
                    uploadBtn.disabled = false;
                }, 2000);
            }
        });