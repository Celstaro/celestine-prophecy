// Main Application Script
class BirthTimeForm {
    constructor() {
        this.currentSection = 0;
        this.formData = {};
        this.uploadedFiles = {};
        this.totalSections = QUESTIONS_DATA.categories.length + 1; // +1 for file upload
        
        this.init();
    }

    async init() {
        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        this.setupEventListeners();
        this.createProgressStepper();
        this.createFormSections();
        this.showSection(0);
        this.updateNavigationButtons();
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.previousSection());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSection());
        document.getElementById('submitBtn').addEventListener('click', () => this.generatePDF());

        // Form submission
        document.getElementById('birthTimeForm').addEventListener('submit', (e) => {
            e.preventDefault();
        });
    }

    createProgressStepper() {
        const stepper = document.getElementById('progressStepper');
        stepper.innerHTML = '';

        QUESTIONS_DATA.categories.forEach((category, index) => {
            const step = document.createElement('div');
            step.className = 'progress-step';
            
            const stepCircle = document.createElement('div');
            stepCircle.className = 'step-circle';
            stepCircle.textContent = index + 1;
            
            const stepConnector = document.createElement('div');
            stepConnector.className = 'step-connector';
            
            const stepLabel = document.createElement('div');
            stepLabel.className = 'step-label';
            stepLabel.textContent = category.title;
            
            step.appendChild(stepCircle);
            if (index < QUESTIONS_DATA.categories.length - 1) {
                step.appendChild(stepConnector);
            }
            step.appendChild(stepLabel);
            
            stepper.appendChild(step);
        });

        // Add file upload step
        const fileUploadStep = document.createElement('div');
        fileUploadStep.className = 'progress-step';
        
        const fileUploadCircle = document.createElement('div');
        fileUploadCircle.className = 'step-circle';
        fileUploadCircle.textContent = QUESTIONS_DATA.categories.length + 1;
        
        const fileUploadLabel = document.createElement('div');
        fileUploadLabel.className = 'step-label';
        fileUploadLabel.textContent = 'آپلود فایل';
        
        fileUploadStep.appendChild(fileUploadCircle);
        fileUploadStep.appendChild(fileUploadLabel);
        
        stepper.appendChild(fileUploadStep);
    }

    createFormSections() {
        const form = document.getElementById('birthTimeForm');
        form.innerHTML = '';

        // Create sections for each category
        QUESTIONS_DATA.categories.forEach((category, categoryIndex) => {
            const section = document.createElement('div');
            section.className = 'form-section';
            section.id = `section-${categoryIndex}`;
            
            const sectionTitle = document.createElement('h2');
            sectionTitle.className = 'section-title';
            sectionTitle.innerHTML = `
                <i data-lucide="${ICON_MAP[category.icon] || 'circle'}"></i>
                ${category.title}
            `;
            
            const sectionDescription = document.createElement('p');
            sectionDescription.className = 'section-description';
            sectionDescription.textContent = 'لطفاً سوالات این بخش را با دقت پاسخ دهید';
            
            section.appendChild(sectionTitle);
            section.appendChild(sectionDescription);

            // Create questions for this category
            category.questions.forEach(question => {
                const questionGroup = this.createQuestionGroup(question, categoryIndex);
                section.appendChild(questionGroup);
            });

            form.appendChild(section);
        });

        // Create file upload section
        const fileUploadSection = this.createFileUploadSection();
        form.appendChild(fileUploadSection);

        // Re-initialize icons after adding new content
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    createQuestionGroup(question, categoryIndex) {
        const questionGroup = document.createElement('div');
        questionGroup.className = 'question-group';
        
        const questionText = document.createElement('h3');
        questionText.className = 'question-text';
        questionText.textContent = question.question;
        questionGroup.appendChild(questionText);

        const formField = this.createFormField(question, categoryIndex);
        questionGroup.appendChild(formField);

        return questionGroup;
    }

    createFormField(question, categoryIndex) {
        const fieldId = `q_${categoryIndex}_${question.id}`;
        
        switch (question.type) {
            case 'text':
                return this.createTextField(question, fieldId);
            case 'textarea':
                return this.createTextareaField(question, fieldId);
            case 'multiple_choice':
                return this.createMultipleChoiceField(question, fieldId);
            default:
                return this.createTextField(question, fieldId);
        }
    }

    createTextField(question, fieldId) {
        const wrapper = document.createElement('div');
        
        const label = document.createElement('label');
        label.className = 'form-label';
        label.textContent = question.question;
        label.htmlFor = fieldId;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.id = fieldId;
        input.name = fieldId;
        input.className = 'form-input';
        input.required = question.required;
        
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.id = `${fieldId}_error`;
        errorMessage.textContent = 'این فیلد الزامی است';
        
        input.addEventListener('change', () => {
            this.updateFormData(fieldId, input.value);
            this.validateField(input, errorMessage);
        });
        
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        wrapper.appendChild(errorMessage);
        
        return wrapper;
    }

    createTextareaField(question, fieldId) {
        const wrapper = document.createElement('div');
        
        const label = document.createElement('label');
        label.className = 'form-label';
        label.textContent = question.question;
        label.htmlFor = fieldId;
        
        const textarea = document.createElement('textarea');
        textarea.id = fieldId;
        textarea.name = fieldId;
        textarea.className = 'form-textarea';
        textarea.placeholder = 'لطفاً پاسخ خود را اینجا بنویسید...';
        textarea.required = question.required;
        
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.id = `${fieldId}_error`;
        errorMessage.textContent = 'این فیلد الزامی است';
        
        textarea.addEventListener('change', () => {
            this.updateFormData(fieldId, textarea.value);
            this.validateField(textarea, errorMessage);
        });
        
        // Add additional fields for textarea if configured
        if (question.has_additional_info) {
            const additionalInfoGroup = document.createElement('div');
            additionalInfoGroup.style.marginTop = '10px';
            
            const additionalLabel = document.createElement('label');
            additionalLabel.className = 'form-label';
            additionalLabel.textContent = question.additional_info_label;
            additionalLabel.htmlFor = `${fieldId}_additional`;
            
            const additionalTextarea = document.createElement('textarea');
            additionalTextarea.id = `${fieldId}_additional`;
            additionalTextarea.name = `${fieldId}_additional`;
            additionalTextarea.className = 'form-textarea';
            additionalTextarea.placeholder = 'اطلاعات تکمیلی که مایل هستید اضافه کنید...';
            additionalTextarea.rows = 3;
            
            additionalTextarea.addEventListener('change', () => {
                this.updateFormData(`${fieldId}_additional`, additionalTextarea.value);
            });
            
            additionalInfoGroup.appendChild(additionalLabel);
            additionalInfoGroup.appendChild(additionalTextarea);
            wrapper.appendChild(additionalInfoGroup);
        }
        
        wrapper.appendChild(label);
        wrapper.appendChild(textarea);
        wrapper.appendChild(errorMessage);
        
        return wrapper;
    }

    createMultipleChoiceField(question, fieldId) {
        const wrapper = document.createElement('div');
        
        const label = document.createElement('label');
        label.className = 'form-label';
        label.textContent = question.question;
        
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'multiple-choice-group';
        
        question.options.forEach((option, index) => {
            const optionWrapper = document.createElement('div');
            optionWrapper.className = 'multiple-choice-option';
            optionWrapper.dataset.value = option;
            
            const optionInput = document.createElement('input');
            optionInput.type = 'radio';
            optionInput.name = fieldId;
            optionInput.value = option;
            optionInput.id = `${fieldId}_${index}`;
            optionInput.style.display = 'none';
            
            const optionText = document.createElement('span');
            optionText.className = 'option-text';
            optionText.textContent = option;
            
            optionWrapper.addEventListener('click', () => {
                // Remove selected class from all options
                optionsContainer.querySelectorAll('.multiple-choice-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                // Add selected class to clicked option
                optionWrapper.classList.add('selected');
                
                // Check the radio input
                optionInput.checked = true;
                
                // Update form data
                this.updateFormData(fieldId, option);
                
                // Handle additional fields if needed
                this.handleAdditionalFields(question, fieldId, wrapper);
            });
            
            optionWrapper.appendChild(optionInput);
            optionWrapper.appendChild(optionText);
            optionsContainer.appendChild(optionWrapper);
        });
        
        wrapper.appendChild(label);
        wrapper.appendChild(optionsContainer);
        
        return wrapper;
    }

    createFileUploadSection() {
        const section = document.createElement('div');
        section.className = 'form-section';
        section.id = `section-${this.totalSections - 1}`;
        
        const sectionTitle = document.createElement('h2');
        sectionTitle.className = 'section-title';
        sectionTitle.innerHTML = `
            <i data-lucide="upload"></i>
            ${QUESTIONS_DATA.file_upload_section.title}
        `;
        
        const sectionDescription = document.createElement('p');
        sectionDescription.className = 'section-description';
        sectionDescription.textContent = QUESTIONS_DATA.file_upload_section.description;
        
        section.appendChild(sectionTitle);
        section.appendChild(sectionDescription);

        // Required files
        const requiredGroup = document.createElement('div');
        requiredGroup.className = 'question-group';
        
        const requiredLabel = document.createElement('h3');
        requiredLabel.className = 'question-text';
        requiredLabel.textContent = 'فایل‌های ضروری:';
        requiredGroup.appendChild(requiredLabel);

        QUESTIONS_DATA.file_upload_section.required_files.forEach((fileType, index) => {
            const uploadGroup = this.createFileUploadGroup(fileType, `required_${index}`, true);
            requiredGroup.appendChild(uploadGroup);
        });

        section.appendChild(requiredGroup);

        // Optional files
        const optionalGroup = document.createElement('div');
        optionalGroup.className = 'question-group';
        
        const optionalLabel = document.createElement('h3');
        optionalLabel.className = 'question-text';
        optionalLabel.textContent = 'فایل‌های اختیاری:';
        optionalGroup.appendChild(optionalLabel);

        QUESTIONS_DATA.file_upload_section.optional_files.forEach((fileType, index) => {
            const uploadGroup = this.createFileUploadGroup(fileType, `optional_${index}`, false);
            optionalGroup.appendChild(uploadGroup);
        });

        section.appendChild(optionalGroup);

        // Add upload tips
        if (QUESTIONS_DATA.file_upload_section.upload_tips) {
            const tipsSection = document.createElement('div');
            tipsSection.className = 'question-group';
            tipsSection.style.background = '#f8f9ff';
            tipsSection.style.padding = '20px';
            tipsSection.style.borderRadius = '12px';
            tipsSection.style.border: '1px solid #5E5CE6';
            
            const tipsTitle = document.createElement('h3');
            tipsTitle.className = 'question-text';
            tipsTitle.style.color = '#5E5CE6';
            tipsTitle.style.marginBottom = '15px';
            tipsTitle.innerHTML = '<i data-lucide="lightbulb"></i> نکات مهم برای آپلود تصاویر:';
            
            tipsSection.appendChild(tipsTitle);
            
            const tipsList = document.createElement('ul');
            tipsList.style.paddingRight = '20px';
            tipsList.style.margin = '0';
            
            QUESTIONS_DATA.file_upload_section.upload_tips.forEach(tip => {
                const tipItem = document.createElement('li');
                tipItem.style.marginBottom = '8px';
                tipItem.style.color = '#4745B8';
                tipItem.textContent = tip;
                tipsList.appendChild(tipItem);
            });
            
            tipsSection.appendChild(tipsList);
            section.appendChild(tipsSection);
        }

        return section;
    }

    createFileUploadGroup(label, groupId, required = false) {
        const wrapper = document.createElement('div');
        wrapper.className = 'question-group';
        
        const labelText = document.createElement('label');
        labelText.className = 'form-label';
        labelText.textContent = label;
        
        const uploadContainer = document.createElement('div');
        uploadContainer.className = 'upload-container';
        uploadContainer.id = `upload_${groupId}`;
        
        const uploadIcon = document.createElement('div');
        uploadIcon.className = 'upload-icon';
        uploadIcon.innerHTML = '<i data-lucide="upload-cloud"></i>';
        
        const uploadText = document.createElement('div');
        uploadText.className = 'upload-text';
        uploadText.textContent = 'فایل را اینجا رها کنید یا کلیک کنید تا انتخاب کنید';
        
        const uploadHint = document.createElement('div');
        uploadHint.className = 'upload-hint';
        uploadHint.textContent = `حداکثر حجم فایل: ${QUESTIONS_DATA.file_upload_section.max_file_size || 50} مگابایت | فرمت‌های مجاز: ${QUESTIONS_DATA.file_upload_section.supported_formats.join(', ')}`;
        
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.id = `file_${groupId}`;
        fileInput.style.display = 'none';
        fileInput.accept = `.${QUESTIONS_DATA.file_upload_section.supported_formats.join(', .')},audio/*`;
        
        uploadContainer.appendChild(uploadIcon);
        uploadContainer.appendChild(uploadText);
        uploadContainer.appendChild(uploadHint);
        uploadContainer.appendChild(fileInput);

        // Event listeners for file upload
        uploadContainer.addEventListener('click', () => fileInput.click());
        uploadContainer.addEventListener('dragover', this.handleDragOver);
        uploadContainer.addEventListener('dragleave', this.handleDragLeave);
        uploadContainer.addEventListener('drop', this.handleDrop.bind(this, groupId, uploadContainer, fileInput));
        fileInput.addEventListener('change', this.handleFileSelect.bind(this, groupId, uploadContainer, fileInput));
        
        wrapper.appendChild(labelText);
        wrapper.appendChild(uploadContainer);
        
        return wrapper;
    }

    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
    }

    handleDrop(groupId, uploadContainer, fileInput, e) {
        e.preventDefault();
        uploadContainer.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(groupId, uploadContainer, files[0]);
        }
    }

    handleFileSelect(groupId, uploadContainer, e) {
        const file = e.target.files[0];
        if (file) {
            this.processFile(groupId, uploadContainer, file);
        }
    }

    processFile(groupId, uploadContainer, file) {
        // Validate file size
        const maxSize = (QUESTIONS_DATA.file_upload_section.max_file_size || 50) * 1024 * 1024;
        if (file.size > maxSize) {
            alert(`حجم فایل باید کمتر از ${QUESTIONS_DATA.file_upload_section.max_file_size || 50} مگابایت باشد`);
            return;
        }

        // Validate file type
        const supportedFormats = QUESTIONS_DATA.file_upload_section.supported_formats;
        const fileExtension = file.name.split('.').pop().toLowerCase();
        if (!supportedFormats.includes(fileExtension) && !file.type.startsWith('audio/')) {
            alert(`فرمت فایل پشتیبانی نمی‌شود. فرمت‌های مجاز: ${supportedFormats.join(', ')}`);
            return;
        }

        // Store file information
        this.uploadedFiles[groupId] = {
            file: file,
            name: file.name,
            size: file.size,
            type: file.type
        };

        // Show file preview
        this.showFilePreview(groupId, uploadContainer, file);
        
        // Update form data
        this.updateFormData(`file_${groupId}`, file.name);
    }
        this.updateFormData(`file_${groupId}`, file.name);
    }

    showFilePreview(groupId, uploadContainer, file) {
        // Remove existing preview
        const existingPreview = uploadContainer.querySelector('.image-preview');
        if (existingPreview) {
            existingPreview.remove();
        }

        const preview = document.createElement('div');
        preview.className = 'image-preview';

        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.alt = 'پیش‌نمایش تصویر';
            
            const reader = new FileReader();
            reader.onload = (e) => {
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
            
            preview.appendChild(img);
        } else {
            const fileIcon = document.createElement('div');
            fileIcon.className = 'upload-icon';
            fileIcon.innerHTML = '<i data-lucide="file-text"></i>';
            preview.appendChild(fileIcon);
        }

        const fileInfo = document.createElement('div');
        fileInfo.className = 'image-info';
        
        const fileName = document.createElement('div');
        fileName.className = 'image-name';
        fileName.textContent = file.name;
        
        const fileSize = document.createElement('div');
        fileSize.className = 'image-size';
        fileSize.textContent = this.formatFileSize(file.size);
        
        fileInfo.appendChild(fileName);
        fileInfo.appendChild(fileSize);
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-image';
        removeBtn.innerHTML = '<i data-lucide="x"></i>';
        removeBtn.addEventListener('click', () => this.removeFile(groupId, uploadContainer));
        
        preview.appendChild(fileInfo);
        preview.appendChild(removeBtn);
        
        uploadContainer.appendChild(preview);
        
        // Re-initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    removeFile(groupId, uploadContainer) {
        delete this.uploadedFiles[groupId];
        
        // Remove preview
        const preview = uploadContainer.querySelector('.image-preview');
        if (preview) {
            preview.remove();
        }
        
        // Clear form data
        this.updateFormData(`file_${groupId}`, '');
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '۰ بایت';
        const k = 1024;
        const sizes = ['بایت', 'کیلوبایت', 'مگابایت'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    updateFormData(fieldId, value) {
        this.formData[fieldId] = value;
    }

    validateField(field, errorMessage) {
        const isValid = field.checkValidity() && field.value.trim() !== '';
        
        if (isValid) {
            field.classList.remove('error');
            errorMessage.classList.remove('show');
        } else {
            field.classList.add('error');
            errorMessage.classList.add('show');
        }
        
        return isValid;
    }

    showSection(sectionIndex) {
        // Hide all sections
        document.querySelectorAll('.form-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show current section
        const currentSectionElement = document.getElementById(`section-${sectionIndex}`);
        if (currentSectionElement) {
            setTimeout(() => {
                currentSectionElement.classList.add('active');
            }, 100);
        }

        this.currentSection = sectionIndex;
        this.updateProgressStepper();
        this.updateNavigationButtons();
    }

    updateProgressStepper() {
        const stepCircles = document.querySelectorAll('.step-circle');
        const stepLabels = document.querySelectorAll('.step-label');
        const stepConnectors = document.querySelectorAll('.step-connector');

        stepCircles.forEach((circle, index) => {
            circle.classList.remove('completed', 'active', 'upcoming');
            
            if (index < this.currentSection) {
                circle.classList.add('completed');
                circle.innerHTML = '<i data-lucide="check"></i>';
            } else if (index === this.currentSection) {
                circle.classList.add('active');
                circle.textContent = index + 1;
            } else {
                circle.classList.add('upcoming');
                circle.textContent = index + 1;
            }
        });

        stepLabels.forEach((label, index) => {
            label.classList.remove('completed', 'active');
            
            if (index < this.currentSection) {
                label.classList.add('completed');
            } else if (index === this.currentSection) {
                label.classList.add('active');
            }
        });

        stepConnectors.forEach((connector, index) => {
            connector.classList.remove('completed');
            if (index < this.currentSection) {
                connector.classList.add('completed');
            }
        });

        // Re-initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        prevBtn.style.display = this.currentSection > 0 ? 'flex' : 'none';
        
        if (this.currentSection === this.totalSections - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'flex';
        } else {
            nextBtn.style.display = 'flex';
            submitBtn.style.display = 'none';
        }
    }

    nextSection() {
        if (this.validateCurrentSection()) {
            this.showSection(this.currentSection + 1);
        }
    }

    previousSection() {
        this.showSection(this.currentSection - 1);
    }

    validateCurrentSection() {
        const currentSectionElement = document.getElementById(`section-${this.currentSection}`);
        if (!currentSectionElement) return true;

        const requiredFields = currentSectionElement.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            const errorMessage = field.parentElement.querySelector('.error-message');
            if (!this.validateField(field, errorMessage)) {
                isValid = false;
            }
        });

        if (!isValid) {
            // Scroll to first error
            const firstError = currentSectionElement.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }

        return isValid;
    }

    async generatePDF() {
        if (!this.validateCurrentSection()) {
            return;
        }

        // Show loading overlay
        const loadingOverlay = document.getElementById('loadingOverlay');
        loadingOverlay.classList.add('active');

        try {
            // Check if jsPDF is available
            if (typeof window.jsPDF === 'undefined') {
                throw new Error('jsPDF library not loaded');
            }

            const { jsPDF } = window.jsPDF;
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            // Set Persian font (simplified - using default for now)
            doc.setFont('helvetica');
            
            // Title
            doc.setFontSize(20);
            doc.text(QUESTIONS_DATA.title, 20, 30);
            
            // Date
            doc.setFontSize(12);
            doc.text(`تاریخ تکمیل: ${new Date().toLocaleDateString('fa-IR')}`, 20, 45);
            
            let yPosition = 60;
            
            // Process each section
            for (let categoryIndex = 0; categoryIndex < QUESTIONS_DATA.categories.length; categoryIndex++) {
                const category = QUESTIONS_DATA.categories[categoryIndex];
                
                // Check if we need a new page
                if (yPosition > 250) {
                    doc.addPage();
                    yPosition = 30;
                }
                
                // Category title
                doc.setFontSize(16);
                doc.setFont('helvetica', 'bold');
                doc.text(category.title, 20, yPosition);
                yPosition += 15;
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(11);
                
                // Process questions in this category
                for (const question of category.questions) {
                    const fieldId = `q_${categoryIndex}_${question.id}`;
                    const answer = this.formData[fieldId];
                    
                    if (answer && answer.trim() !== '') {
                        // Question text
                        const questionLines = doc.splitTextToSize(question.question, 170);
                        doc.text(questionLines, 25, yPosition);
                        yPosition += questionLines.length * 5 + 3;
                        
                        // Answer text
                        const answerLines = doc.splitTextToSize(answer, 170);
                        doc.text(answerLines, 25, yPosition);
                        yPosition += answerLines.length * 5 + 8;
                        
                        // Check if we need a new page
                        if (yPosition > 250) {
                            doc.addPage();
                            yPosition = 30;
                        }
                    }
                }
                
                yPosition += 10;
            }

            // Add uploaded files section
            if (Object.keys(this.uploadedFiles).length > 0) {
                if (yPosition > 220) {
                    doc.addPage();
                    yPosition = 30;
                }
                
                doc.setFontSize(16);
                doc.setFont('helvetica', 'bold');
                doc.text('فایل‌های آپلود شده', 20, yPosition);
                yPosition += 15;
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(11);
                
                Object.entries(this.uploadedFiles).forEach(([groupId, fileInfo]) => {
                    const fileLabel = groupId.includes('required') ? 
                        QUESTIONS_DATA.file_upload_section.required_files[parseInt(groupId.split('_')[1])] :
                        QUESTIONS_DATA.file_upload_section.optional_files[parseInt(groupId.split('_')[1])];
                    
                    doc.text(`• ${fileLabel}: ${fileInfo.name}`, 25, yPosition);
                    yPosition += 8;
                });
            }

            // Save the PDF
            const fileName = `پرسش-نامه-اصلاح-ساعت-تولد-${new Date().toISOString().split('T')[0]}.pdf`;
            doc.save(fileName);
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('خطا در تولید PDF. لطفاً مجدداً تلاش کنید.');
        } finally {
            // Hide loading overlay
            loadingOverlay.classList.remove('active');
        }
    }

    handleAdditionalFields(question, fieldId, wrapper) {
        // Remove existing additional fields
        const existingAdditional = wrapper.querySelector('.additional-fields');
        if (existingAdditional) {
            existingAdditional.remove();
        }

        const additionalFields = document.createElement('div');
        additionalFields.className = 'additional-fields';
        additionalFields.style.cssText = 'margin-top: 15px; padding: 15px; background: #f8f9ff; border-radius: 8px; border-right: 3px solid #5E5CE6;';

        // Handle time input for birth time question
        if (question.requires_time_input) {
            const timeInputGroup = document.createElement('div');
            timeInputGroup.style.marginBottom = '15px';
            
            const timeLabel = document.createElement('label');
            timeLabel.className = 'form-label';
            timeLabel.textContent = question.time_input_label;
            timeLabel.htmlFor = `${fieldId}_time`;
            
            const timeInput = document.createElement('input');
            timeInput.type = 'time';
            timeInput.id = `${fieldId}_time`;
            timeInput.name = `${fieldId}_time`;
            timeInput.className = 'form-input';
            timeInput.placeholder = 'مثل 14:30';
            
            timeInput.addEventListener('change', () => {
                this.updateFormData(`${fieldId}_time`, timeInput.value);
            });
            
            timeInputGroup.appendChild(timeLabel);
            timeInputGroup.appendChild(timeInput);
            additionalFields.appendChild(timeInputGroup);
        }

        // Handle birth dates for family members
        if (question.has_birth_date) {
            const birthDateGroup = document.createElement('div');
            birthDateGroup.style.marginBottom = '15px';
            
            const birthDateLabel = document.createElement('label');
            birthDateLabel.className = 'form-label';
            birthDateLabel.textContent = question.birth_date_label;
            birthDateLabel.htmlFor = `${fieldId}_birth_date`;
            
            const birthDateInput = document.createElement('input');
            birthDateInput.type = 'date';
            birthDateInput.id = `${fieldId}_birth_date`;
            birthDateInput.name = `${fieldId}_birth_date`;
            birthDateInput.className = 'form-input';
            
            birthDateInput.addEventListener('change', () => {
                this.updateFormData(`${fieldId}_birth_date`, birthDateInput.value);
            });
            
            birthDateGroup.appendChild(birthDateLabel);
            birthDateGroup.appendChild(birthDateInput);
            additionalFields.appendChild(birthDateGroup);
        }

        // Handle multiple birth dates for children
        if (question.requires_birth_dates === 'children') {
            const childrenBirthDatesGroup = document.createElement('div');
            childrenBirthDatesGroup.style.marginBottom = '15px';
            
            const birthDatesLabel = document.createElement('label');
            birthDatesLabel.className = 'form-label';
            birthDatesLabel.textContent = question.birth_dates_label;
            
            const container = document.createElement('div');
            container.style.display = 'flex';
            container.style.flexDirection = 'column';
            container.style.gap = '10px';
            
            // Add 4 child birth date fields (maximum)
            for (let i = 1; i <= 4; i++) {
                const childField = document.createElement('div');
                childField.style.display = 'flex';
                childField.style.alignItems = 'center';
                childField.style.gap = '10px';
                
                const childLabel = document.createElement('span');
                childLabel.style.minWidth = '80px';
                childLabel.textContent = `فرزند ${i}:`;
                
                const childInput = document.createElement('input');
                childInput.type = 'date';
                childInput.id = `${fieldId}_child_${i}_birth_date`;
                childInput.name = `${fieldId}_child_${i}_birth_date`;
                childInput.className = 'form-input';
                childInput.style.flex = '1';
                
                childInput.addEventListener('change', () => {
                    this.updateFormData(`${fieldId}_child_${i}_birth_date`, childInput.value);
                });
                
                childField.appendChild(childLabel);
                childField.appendChild(childInput);
                container.appendChild(childField);
            }
            
            childrenBirthDatesGroup.appendChild(birthDatesLabel);
            childrenBirthDatesGroup.appendChild(container);
            additionalFields.appendChild(childrenBirthDatesGroup);
        }

        // Handle death dates for parents
        if (question.requires_dates) {
            question.requires_dates.forEach(dateField => {
                const deathDateGroup = document.createElement('div');
                deathDateGroup.style.marginBottom = '15px';
                
                const deathDateLabel = document.createElement('label');
                deathDateLabel.className = 'form-label';
                deathDateLabel.textContent = dateField.includes('mother') ? 'تاریخ فوت مادر (اختیاری)' : 'تاریخ فوت پدر (اختیاری)';
                deathDateLabel.htmlFor = `${fieldId}_${dateField}`;
                
                const deathDateInput = document.createElement('input');
                deathDateInput.type = 'date';
                deathDateInput.id = `${fieldId}_${dateField}`;
                deathDateInput.name = `${fieldId}_${dateField}`;
                deathDateInput.className = 'form-input';
                
                deathDateInput.addEventListener('change', () => {
                    this.updateFormData(`${fieldId}_${dateField}`, deathDateInput.value);
                });
                
                deathDateGroup.appendChild(deathDateLabel);
                deathDateGroup.appendChild(deathDateInput);
                additionalFields.appendChild(deathDateGroup);
            });
        }

        // Handle migration location details
        if (question.requires_location_details) {
            const locationGroup = document.createElement('div');
            locationGroup.style.marginBottom = '15px';
            
            const locationLabel = document.createElement('label');
            locationLabel.className = 'form-label';
            locationLabel.textContent = question.location_details_label;
            locationLabel.htmlFor = `${fieldId}_location_details`;
            
            const locationTextarea = document.createElement('textarea');
            locationTextarea.id = `${fieldId}_location_details`;
            locationTextarea.name = `${fieldId}_location_details`;
            locationTextarea.className = 'form-textarea';
            locationTextarea.placeholder = 'مثل: از تهران، ایران به استکهلم، سوئد در سال 1395';
            
            locationTextarea.addEventListener('change', () => {
                this.updateFormData(`${fieldId}_location_details`, locationTextarea.value);
            });
            
            locationGroup.appendChild(locationLabel);
            locationGroup.appendChild(locationTextarea);
            additionalFields.appendChild(locationGroup);
        }

        // Add additional info textarea if configured
        if (question.has_additional_info) {
            const additionalInfoGroup = document.createElement('div');
            additionalInfoGroup.style.marginBottom = '15px';
            
            const additionalInfoLabel = document.createElement('label');
            additionalInfoLabel.className = 'form-label';
            additionalInfoLabel.textContent = question.additional_info_label;
            additionalInfoLabel.htmlFor = `${fieldId}_additional`;
            
            const additionalInfoTextarea = document.createElement('textarea');
            additionalInfoTextarea.id = `${fieldId}_additional`;
            additionalInfoTextarea.name = `${fieldId}_additional`;
            additionalInfoTextarea.className = 'form-textarea';
            additionalInfoTextarea.placeholder = 'اطلاعات تکمیلی که مایل هستید اضافه کنید...';
            
            additionalInfoTextarea.addEventListener('change', () => {
                this.updateFormData(`${fieldId}_additional`, additionalInfoTextarea.value);
            });
            
            additionalInfoGroup.appendChild(additionalInfoLabel);
            additionalInfoGroup.appendChild(additionalInfoTextarea);
            additionalFields.appendChild(additionalInfoGroup);
        }

        // Only add additional fields if there are any
        if (additionalFields.children.length > 0) {
            wrapper.appendChild(additionalFields);
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BirthTimeForm();
});

// Initialize Lucide icons after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});