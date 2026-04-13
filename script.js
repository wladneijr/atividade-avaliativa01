 const form = document.getElementById('formEndereco');
        const inputCep = document.getElementById('cep');
        const inputUf = document.getElementById('uf');
        const inputNumero = document.getElementById('numero');
        const inputLogradouro = document.getElementById('logradouro');

        // Máscara de CEP com Grupos de Captura
        inputCep.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
            
            // Aplica a máscara: (5 dígitos)-(3 dígitos)
            // O replace usa os grupos $1 e $2 capturados pelos parênteses
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
            
            e.target.value = value;
        });

        // UF sempre em maiúsculo
        inputUf.addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
        });

        // Validação e Envio
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const cepRegex = /^\d{5}-\d{3}$/;
            const ufRegex = /^[A-Z]{2}$/;
            const numeroRegex = /^\d+$/;

            // Validação CEP
            if (!cepRegex.test(inputCep.value)) {
                alert("CEP inválido! Use o formato 00000-000.");
                return;
            }

            // Validação Logradouro
            if (inputLogradouro.value.trim().length < 5) {
                alert("O logradouro deve ter no mínimo 5 caracteres.");
                return;
            }

            // Validação Número
            if (!numeroRegex.test(inputNumero.value)) {
                alert("O campo Número deve conter apenas dígitos.");
                return;
            }

            // Validação UF
            if (!ufRegex.test(inputUf.value)) {
                alert("UF inválida! Digite apenas 2 letras (ex: SP).");
                return;
            }

            // Se chegou aqui, está tudo OK
            alert("Endereço cadastrado com sucesso!");
            console.log({
                cep: inputCep.value,
                logradouro: inputLogradouro.value,
                numero: inputNumero.value,
                uf: inputUf.value,
                complemento: document.getElementById('complemento').value
            });
            
            form.reset();
        });