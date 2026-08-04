function validar() {
			 //definicao variaveis
				var nome = form1.nome.value;
				var nota = form1.opcao.value;
				if(nome == "") {
					alert("campo inválido! digite seu nome!");
					form1.nome.focus ();
					return false;
				}
				if(nota == "") {
					alert("campo inválido! selecione uma nota!");
					form1.opcao.focus();
					return false;
				}
				return true;
				}
			//função form - exibe aviso de envio de dados
			function processaform(){
				if(validar()) {
					alert("Dados enviados com sucesso!");
					form1.reset();
				}
				return false;
				}